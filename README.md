# best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/unuserv01-lab/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/unuserv01-lab/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Duit Kas Rumah — situs anggaran rumah tangga Indonesia dengan metode amplop. Gaji Rp 7.500.000 dipecah ke 11 amplop, pengeluaran dicatat per amplop, tagihan terpantau sisa harinya, dan ada simulator kalau gaji turun 20%. Semua bekerja di peramban tanpa jaringan; data tersimpan di localStorage.

## Run it

```sh
node serve.ts
```

Lalu buka http://localhost:8080. Bisa juga dibuka langsung sebagai berkas: `app/index.html` lewat `file://` di Chrome atau Firefox — tidak ada permintaan jaringan sama sekali.

Serahkan entry dengan:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` memeriksa dulu konsistensi data (total amplop = gaji, jumlah transaksi per amplop = terpakai), lalu menyalin `app/` dan `screenshots/` dan menulis `dossier.json`.

## Halaman dan tools

| Halaman | Yang bekerja |
|---|---|
| Dasbor (`index.html`) | Ringkasan gaji Rp 7.500.000, total amplop, terpakai Rp 5.582.000, sisa Rp 1.918.000; diagram lingkaran 11 amplop; 3 amplop paling terpakai; 3 tujuan; tagihan terdekat |
| Amplop (`amplop.html`) | Input gaji + slider persen tiap amplop; total selalu 100% — geseran diambil dari amplop Sisa / Jaga-jaga |
| Pengeluaran (`pengeluaran.html`) | Formulir catat transaksi (40 contoh); transaksi baru mengurangi saldo amplop, mengubah grafik, dan bertahan setelah reload; saring per amplop |
| Tagihan (`tagihan.html`) | 8 tagihan Desember 2026, total Rp 2.682.000, sisa hari dihitung dari hari ini; tombol "sudah dibayar" mengurangi sisa komitmen |
| Grafik (`grafik.html`) | Diagram lingkaran alokasi lawan realisasi + batang per amplop + tabel angka lengkap |
| Simulasi (`simulasi.html`) | Slider gaji turun 0–50% (standar 20% → Rp 6.000.000); dua skenario berdampingan + saran potongan berurutan |

## Data contoh

Keluarga Budi & Sari, Surabaya, gajian tanggal 25, periode November 2026. 11 amplop (Makan 35%, Transport 12%, Listrik & Air 8%, Sekolah 10%, Cicilan 15%, Arisan 5%, Darurat 5%, Pulsa 3%, Kesehatan 4%, Hiburan 2%, Sisa 1%), 8 tagihan Desember 2026, 40 transaksi, 3 tujuan (dana darurat Rp 2.250.000 dari Rp 22.500.000; DP motor Rp 3.100.000 dari Rp 12.000.000; biaya masuk SD Rp 2.000.000 dari Rp 15.000.000). Data statis ada di `app/data/*.json`; logika di `app/js/budget.js` memakai angka yang sama.

## Struktur

```
main.ts            penyerahan entry + cek konsistensi data
serve.ts           peladen statis lokal (pengembangan saja)
vendor/            pustaka make.fun, disalin apa adanya dari kit
app/
  index.html       dasbor
  amplop.html      kalkulator gaji-ke-amplop
  pengeluaran.html pelacak pengeluaran per amplop
  tagihan.html     kalender tagihan + sisa hari
  grafik.html      diagram alokasi lawan realisasi
  simulasi.html    simulator gaji turun
  css/style.css    mobile-first (390px & 1280px, target sentuh ≥44px)
  js/budget.js     seluruh logika: DOM + localStorage, tanpa jaringan
  data/*.json      data contoh statis
screenshots/        4 tangkapan asli dari situs ini (1 ponsel)
```

## Verifikasi

- Semua tautan nav membuka halaman yang ada; semua tombol, slider, dan input mengubah angka yang terlihat.
- Total amplop selalu sama dengan gaji; slider tidak bisa melewati 100%.
- Transaksi baru muncul di daftar, mengurangi saldo amplop, dan mengubah grafik.
- localStorage bertahan setelah reload; tombol "Reset ke data contoh" mengembalikan angka awal.
- Tagihan menampilkan sisa hari dan total yang benar.
- Diuji offline (`file://`, jaringan dimatikan) dan di lebar 390px tanpa scroll horizontal.
- `vendor/makefun-frontend.ts` identik dengan kit (`diff` bersih).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
