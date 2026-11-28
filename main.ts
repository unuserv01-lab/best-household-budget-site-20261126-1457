// Duit Kas Rumah — penyerahan entry (Node 22, pustaka standar saja).
// main.ts menyerahkan situs: memeriksa dulu konsistensi data contoh
// (total amplop harus sama dengan gaji, jumlah transaksi per amplop
// harus sama dengan yang terpakai), lalu menyalin app/ dan screenshots/
// ke /output dan menulis /output/dossier.json dengan pustaka make.fun
// yang disalin apa adanya di vendor/makefun-frontend.ts.
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function bacaJSON(relatif: string): any {
  return JSON.parse(readFileSync(join(here, relatif), 'utf8'));
}

function periksaKonsistensi(): void {
  const keluarga = bacaJSON('app/data/keluarga.json');
  const amplop = bacaJSON('app/data/amplop.json');
  const transaksi = bacaJSON('app/data/transaksi.json');
  const tagihan = bacaJSON('app/data/tagihan.json');
  const tujuan = bacaJSON('app/data/tujuan.json');

  const gaji = keluarga.gajiBulanan;
  if (gaji !== amplop.gaji) throw new Error('gaji keluarga.json (' + gaji + ') != gaji amplop.json (' + amplop.gaji + ')');

  const totalPersen = amplop.amplop.reduce((s: number, a: any) => s + a.persen, 0);
  if (totalPersen !== 100) throw new Error('total persen amplop ' + totalPersen + ', harus 100');

  const totalAnggaran = amplop.amplop.reduce(
    (s: number, a: any) => s + Math.round(gaji * a.persen / 100), 0);
  if (totalAnggaran !== gaji) throw new Error('total amplop Rp ' + totalAnggaran + ' != gaji Rp ' + gaji);

  for (const a of amplop.amplop) {
    const dariTransaksi = transaksi.transaksi
      .filter((t: any) => t.amplop === a.id)
      .reduce((s: number, t: any) => s + t.jumlah, 0);
    if (dariTransaksi !== a.terpakai) {
      throw new Error('amplop ' + a.id + ': transaksi Rp ' + dariTransaksi + ' != terpakai Rp ' + a.terpakai);
    }
  }
  if (transaksi.transaksi.length !== 40) throw new Error('transaksi harus 40, ada ' + transaksi.transaksi.length);
  if (amplop.amplop.length !== 11) throw new Error('amplop harus 11, ada ' + amplop.amplop.length);
  if (tagihan.tagihan.length !== 8) throw new Error('tagihan harus 8, ada ' + tagihan.tagihan.length);
  if (tujuan.tujuan.length !== 3) throw new Error('tujuan harus 3, ada ' + tujuan.tujuan.length);

  const totalTagihan = tagihan.tagihan.reduce((s: number, t: any) => s + t.jumlah, 0);
  if (totalTagihan !== 2682000) throw new Error('total tagihan Rp ' + totalTagihan + ', harus Rp 2682000');

  for (const t of tujuan.tujuan) {
    if (t.terkumpul >= t.target) throw new Error('tujuan ' + t.id + ' sudah tercapai, bukan contoh yang hidup');
  }
  console.log('cek konsistensi lolos: gaji Rp ' + gaji + ', 11 amplop = 100%, 40 transaksi, 8 tagihan Rp 2682000, 3 tujuan.');
}

periksaKonsistensi();

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
console.log('dossier.json ditulis ke ' + out);
