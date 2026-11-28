/* Duit Kas Rumah — semua logika di peramban, tanpa jaringan.
   Data contoh sama dengan app/data/*.json. Perubahan pengguna
   (gaji, persen amplop, transaksi baru, tagihan dibayar) disimpan
   di localStorage kunci "duit-kas-rumah-v1" dan bertahan setelah reload. */
"use strict";

var KUNCI = "duit-kas-rumah-v1";

var DATA_AWAL = {
  gaji: 7500000,
  keluarga: "Keluarga Budi & Sari",
  kota: "Surabaya",
  periode: "November 2026",
  amplop: [
    { id: "makan", nama: "Makan", persen: 35, terpakai: 1940000, warna: "#c2703d" },
    { id: "transport", nama: "Transport", persen: 12, terpakai: 545000, warna: "#3d7ac2" },
    { id: "listrik", nama: "Listrik & Air", persen: 8, terpakai: 512000, warna: "#c2a13d" },
    { id: "sekolah", nama: "Sekolah", persen: 10, terpakai: 690000, warna: "#4d9b6a" },
    { id: "cicilan", nama: "Cicilan", persen: 15, terpakai: 1125000, warna: "#8a5fc0" },
    { id: "arisan", nama: "Arisan", persen: 5, terpakai: 375000, warna: "#c05f8a" },
    { id: "darurat", nama: "Darurat", persen: 5, terpakai: 0, ditabung: 375000, warna: "#3d9b8a" },
    { id: "pulsa", nama: "Pulsa & Data", persen: 3, terpakai: 180000, warna: "#7a8a99" },
    { id: "kesehatan", nama: "Kesehatan", persen: 4, terpakai: 120000, warna: "#b03d3d" },
    { id: "hiburan", nama: "Hiburan", persen: 2, terpakai: 95000, warna: "#d07a2d" },
    { id: "sisa", nama: "Sisa / Jaga-jaga", persen: 1, terpakai: 0, warna: "#5a6b3d" }
  ],
  tagihan: [
    { id: "listrik-pln", nama: "Listrik PLN", jatuhTempo: "2026-12-01", jumlah: 300000 },
    { id: "air-pdam", nama: "Air PDAM", jatuhTempo: "2026-12-02", jumlah: 132000 },
    { id: "cicilan-motor", nama: "Cicilan motor", jatuhTempo: "2026-12-05", jumlah: 750000 },
    { id: "cicilan-hp", nama: "Cicilan HP", jatuhTempo: "2026-12-05", jumlah: 375000 },
    { id: "spp", nama: "SPP sekolah", jatuhTempo: "2026-12-10", jumlah: 450000 },
    { id: "arisan", nama: "Arisan RT", jatuhTempo: "2026-12-15", jumlah: 375000 },
    { id: "iuran-rt", nama: "Iuran RT & kebersihan", jatuhTempo: "2026-12-20", jumlah: 50000 },
    { id: "internet", nama: "Langganan internet", jatuhTempo: "2026-12-28", jumlah: 250000 }
  ],
  transaksi: [
    { tanggal: "2026-11-01", amplop: "makan", keterangan: "Belanja pasar Minggu 1", jumlah: 320000 },
    { tanggal: "2026-11-01", amplop: "listrik", keterangan: "Token listrik", jumlah: 200000 },
    { tanggal: "2026-11-02", amplop: "pulsa", keterangan: "Pulsa ayah", jumlah: 60000 },
    { tanggal: "2026-11-02", amplop: "pulsa", keterangan: "Pulsa ibu", jumlah: 60000 },
    { tanggal: "2026-11-02", amplop: "transport", keterangan: "Bensin", jumlah: 45000 },
    { tanggal: "2026-11-03", amplop: "makan", keterangan: "Beras 10 kg", jumlah: 95000 },
    { tanggal: "2026-11-03", amplop: "sekolah", keterangan: "SPP anak (1)", jumlah: 300000 },
    { tanggal: "2026-11-03", amplop: "sekolah", keterangan: "SPP anak (2)", jumlah: 150000 },
    { tanggal: "2026-11-04", amplop: "pulsa", keterangan: "Paket data", jumlah: 35000 },
    { tanggal: "2026-11-05", amplop: "makan", keterangan: "Beras tambahan 5 kg", jumlah: 50000 },
    { tanggal: "2026-11-05", amplop: "listrik", keterangan: "Tagihan air PDAM", jumlah: 132000 },
    { tanggal: "2026-11-05", amplop: "cicilan", keterangan: "Cicilan motor", jumlah: 500000 },
    { tanggal: "2026-11-05", amplop: "cicilan", keterangan: "Cicilan motor (pokok)", jumlah: 250000 },
    { tanggal: "2026-11-06", amplop: "sekolah", keterangan: "Buku & alat tulis", jumlah: 120000 },
    { tanggal: "2026-11-07", amplop: "transport", keterangan: "Bensin", jumlah: 50000 },
    { tanggal: "2026-11-08", amplop: "makan", keterangan: "Belanja pasar Minggu 2", jumlah: 285000 },
    { tanggal: "2026-11-08", amplop: "kesehatan", keterangan: "Obat flu", jumlah: 65000 },
    { tanggal: "2026-11-09", amplop: "sekolah", keterangan: "Uang saku 2 minggu", jumlah: 80000 },
    { tanggal: "2026-11-10", amplop: "makan", keterangan: "Minyak goreng + gula", jumlah: 98000 },
    { tanggal: "2026-11-10", amplop: "cicilan", keterangan: "Cicilan HP", jumlah: 375000 },
    { tanggal: "2026-11-11", amplop: "transport", keterangan: "Parkir & tol", jumlah: 85000 },
    { tanggal: "2026-11-12", amplop: "makan", keterangan: "Sayur & lauk harian", jumlah: 87000 },
    { tanggal: "2026-11-13", amplop: "kesehatan", keterangan: "Vitamin C", jumlah: 30000 },
    { tanggal: "2026-11-14", amplop: "makan", keterangan: "Sayur & lauk akhir pekan", jumlah: 100000 },
    { tanggal: "2026-11-14", amplop: "transport", keterangan: "Servis motor (oli)", jumlah: 200000 },
    { tanggal: "2026-11-14", amplop: "transport", keterangan: "Ganti kampas rem", jumlah: 120000 },
    { tanggal: "2026-11-15", amplop: "makan", keterangan: "Belanja pasar Minggu 3", jumlah: 310000 },
    { tanggal: "2026-11-15", amplop: "arisan", keterangan: "Arisan RT", jumlah: 200000 },
    { tanggal: "2026-11-15", amplop: "arisan", keterangan: "Arisan keluarga", jumlah: 175000 },
    { tanggal: "2026-11-16", amplop: "listrik", keterangan: "Token listrik", jumlah: 100000 },
    { tanggal: "2026-11-16", amplop: "hiburan", keterangan: "Nonton bioskop", jumlah: 35000 },
    { tanggal: "2026-11-16", amplop: "hiburan", keterangan: "Camilan bioskop", jumlah: 25000 },
    { tanggal: "2026-11-17", amplop: "sekolah", keterangan: "Les tambahan", jumlah: 40000 },
    { tanggal: "2026-11-18", amplop: "pulsa", keterangan: "Paket data tambahan", jumlah: 25000 },
    { tanggal: "2026-11-18", amplop: "makan", keterangan: "Bekal sekolah sebulan", jumlah: 300000 },
    { tanggal: "2026-11-20", amplop: "transport", keterangan: "Bensin", jumlah: 45000 },
    { tanggal: "2026-11-21", amplop: "kesehatan", keterangan: "Vitamin anak", jumlah: 25000 },
    { tanggal: "2026-11-22", amplop: "makan", keterangan: "Belanja pasar Minggu 4", jumlah: 295000 },
    { tanggal: "2026-11-23", amplop: "hiburan", keterangan: "Jajan akhir pekan", jumlah: 35000 },
    { tanggal: "2026-11-24", amplop: "listrik", keterangan: "Token listrik tambahan", jumlah: 80000 }
  ],
  tujuan: [
    { id: "dana-darurat", nama: "Dana darurat 6 bulan", target: 22500000, terkumpul: 2250000, sisihanBulanan: 375000 },
    { id: "dp-motor", nama: "DP motor baru", target: 12000000, terkumpul: 3100000, sisihanBulanan: 500000 },
    { id: "masuk-sd", nama: "Biaya masuk SD", target: 15000000, terkumpul: 2000000, sisihanBulanan: 400000 }
  ]
};

var WAJIB = ["makan", "transport", "listrik", "sekolah", "cicilan"];

function rupiah(n) {
  return "Rp " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function keadaanAwal() {
  var persen = {};
  DATA_AWAL.amplop.forEach(function (a) { persen[a.id] = a.persen; });
  return { gaji: DATA_AWAL.gaji, persen: persen, tambahan: [], dibayar: [], potong: 20 };
}

function muatKeadaan() {
  try {
    var mentah = localStorage.getItem(KUNCI);
    if (!mentah) return keadaanAwal();
    var k = JSON.parse(mentah);
    var awal = keadaanAwal();
    if (typeof k.gaji === "number" && k.gaji > 0) awal.gaji = k.gaji;
    if (k.persen) Object.keys(awal.persen).forEach(function (id) {
      if (typeof k.persen[id] === "number") awal.persen[id] = k.persen[id];
    });
    if (Array.isArray(k.tambahan)) awal.tambahan = k.tambahan;
    if (Array.isArray(k.dibayar)) awal.dibayar = k.dibayar;
    if (typeof k.potong === "number") awal.potong = k.potong;
    return awal;
  } catch (e) { return keadaanAwal(); }
}

function simpanKeadaan() {
  try { localStorage.setItem(KUNCI, JSON.stringify(keadaan)); } catch (e) { /* penyimpanan penuh: tetap jalan */ }
}

var keadaan = muatKeadaan();

function semuaTransaksi() {
  return DATA_AWAL.transaksi.concat(keadaan.tambahan);
}

function hitungAmplop() {
  return DATA_AWAL.amplop.map(function (a) {
    var anggaran = Math.round(keadaan.gaji * keadaan.persen[a.id] / 100);
    var terpakai = a.terpakai;
    keadaan.tambahan.forEach(function (t) { if (t.amplop === a.id) terpakai += t.jumlah; });
    return {
      id: a.id, nama: a.nama, warna: a.warna, persen: keadaan.persen[a.id],
      anggaran: anggaran, terpakai: terpakai, sisa: anggaran - terpakai,
      ditabung: a.ditabung || 0
    };
  });
}

function totalPersen() {
  var t = 0;
  Object.keys(keadaan.persen).forEach(function (id) { t += keadaan.persen[id]; });
  return t;
}

function totalTerpakai(daftar) {
  return daftar.reduce(function (s, a) { return s + a.terpakai; }, 0);
}

function tanggalPanjang(iso) {
  var namaBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  var p = iso.split("-");
  return parseInt(p[2], 10) + " " + namaBulan[parseInt(p[1], 10) - 1] + " " + p[0];
}

function sisaHari(iso) {
  var kini = new Date(); kini.setHours(0, 0, 0, 0);
  var jatuh = new Date(iso + "T00:00:00"); jatuh.setHours(0, 0, 0, 0);
  return Math.round((jatuh.getTime() - kini.getTime()) / 86400000);
}

function teksSisaHari(d) {
  if (d > 1) return d + " hari lagi";
  if (d === 1) return "besok";
  if (d === 0) return "hari ini";
  return "lewat " + (-d) + " hari";
}

function donutSVG(bagian, tengah) {
  var r = 80, keliling = 2 * Math.PI * r, total = 0;
  bagian.forEach(function (b) { total += b.nilai; });
  var offset = 0, lingkaran = "";
  bagian.forEach(function (b) {
    if (b.nilai <= 0 || total <= 0) return;
    var panjang = b.nilai / total * keliling;
    lingkaran += '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="' + b.warna +
      '" stroke-width="34" stroke-dasharray="' + panjang.toFixed(2) + " " + (keliling - panjang).toFixed(2) +
      '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 100 100)"/>';
    offset += panjang;
  });
  return '<svg viewBox="0 0 200 200" width="220" height="220" role="img" aria-label="Diagram lingkaran ' + tengah + '">' +
    '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="#e8dfca" stroke-width="34"/>' +
    lingkaran +
    '<text x="100" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="#2b2620">' + tengah + "</text>" +
    '<text x="100" y="118" text-anchor="middle" font-size="12" fill="#6d6257">' + rupiah(total) + "</text></svg>";
}

function legendaHTML(bagian) {
  return '<ul class="legenda">' + bagian.map(function (b) {
    return '<li><span class="titik" style="background:' + b.warna + '"></span>' + b.label +
      ' — <span class="angka">' + rupiah(b.nilai) + "</span></li>";
  }).join("") + "</ul>";
}

function kelasSisa(a) {
  if (a.anggaran <= 0) return "";
  var rasio = a.sisa / a.anggaran;
  if (rasio < 0) return "bahaya";
  if (rasio < 0.2) return "waspada";
  return "";
}

function lencanaSisa(a) {
  if (a.terpakai >= a.anggaran && a.anggaran > 0) return '<span class="lencana lunas">Lunas dipakai</span>';
  var rasio = a.anggaran > 0 ? a.sisa / a.anggaran : 1;
  if (rasio < 0.2 && rasio >= 0) return '<span class="lencana waspada">Tinggal ' + Math.round(rasio * 100) + "%</span>";
  if (rasio < 0) return '<span class="lencana bahaya">Lebih ' + rupiah(-a.sisa) + "</span>";
  return "";
}

function barAmplop(a) {
  var pakai = a.anggaran > 0 ? Math.min(100, Math.round(a.terpakai / a.anggaran * 100)) : 0;
  var kelas = kelasSisa(a) === "bahaya" ? "bahaya" : (kelasSisa(a) === "waspada" ? "waspada" : "");
  return '<div class="amplop-item"><div class="amplop-kepala"><span><span class="titik" style="background:' + a.warna +
    '"></span><strong>' + a.nama + "</strong>" + lencanaSisa(a) + '</span><span class="angka">' +
    rupiah(a.terpakai) + " / " + rupiah(a.anggaran) + '</span></div><div class="bar-luar" role="img" aria-label="' +
    a.nama + " terpakai " + pakai + ' persen"><div class="bar-dalam ' + kelas + '" style="width:' + pakai + '%"></div></div>' +
    '<div class="kecil">Sisa <span class="angka">' + rupiah(a.sisa) + "</span> dari " + a.persen + "% gaji</div></div>";
}

function tandaiNav() {
  var halaman = document.body.getAttribute("data-halaman") || "index";
  document.querySelectorAll("nav.utama a").forEach(function (tautan) {
    if (tautan.getAttribute("data-nav") === halaman) tautan.setAttribute("aria-current", "page");
  });
}

function pasangReset() {
  document.querySelectorAll(".tombol-reset").forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      try { localStorage.removeItem(KUNCI); } catch (e) { /* abaikan */ }
      location.reload();
    });
  });
}

function renderDasbor() {
  var daftar = hitungAmplop();
  var terpakai = totalTerpakai(daftar);
  var sisa = keadaan.gaji - terpakai;
  var el = function (id) { return document.getElementById(id); };
  if (el("gaji-besar")) el("gaji-besar").textContent = rupiah(keadaan.gaji);
  if (el("total-amplop")) el("total-amplop").textContent = rupiah(keadaan.gaji);
  if (el("total-terpakai")) el("total-terpakai").textContent = rupiah(terpakai);
  if (el("sisa-amplop")) el("sisa-amplop").textContent = rupiah(sisa);
  var belum = DATA_AWAL.tagihan.filter(function (t) { return keadaan.dibayar.indexOf(t.id) === -1; })
    .sort(function (a, b) { return a.jatuhTempo < b.jatuhTempo ? -1 : 1; });
  var pita = el("pita-tagihan");
  if (pita && belum.length) {
    var dekat = belum[0];
    pita.innerHTML = "<strong>" + dekat.nama + " jatuh tempo " + teksSisaHari(sisaHari(dekat.jatuhTempo)) +
      "</strong> — " + rupiah(dekat.jumlah) + " pada " + tanggalPanjang(dekat.jatuhTempo) +
      '. <a href="tagihan.html">Lihat semua tagihan</a>';
  }
  var donut = el("donut-dasbor");
  if (donut) donut.innerHTML = donutSVG(daftar.map(function (a) {
    return { warna: a.warna, nilai: a.anggaran, label: a.nama };
  }), "11 amplop");
  var legenda = el("legenda-dasbor");
  if (legenda) legenda.innerHTML = legendaHTML(daftar.map(function (a) {
    return { warna: a.warna, nilai: a.anggaran, label: a.nama + " " + a.persen + "%" };
  }));
  var atas = el("amplop-atas");
  if (atas) {
    var tiga = daftar.slice().sort(function (a, b) { return b.terpakai - a.terpakai; }).slice(0, 3);
    atas.innerHTML = tiga.map(barAmplop).join("");
  }
  var tujuan = el("tujuan-ringkas");
  if (tujuan) {
    tujuan.innerHTML = DATA_AWAL.tujuan.map(function (t) {
      var pct = Math.round(t.terkumpul / t.target * 100);
      return '<div class="amplop-item"><div class="amplop-kepala"><span><strong>' + t.nama +
        '</strong></span><span class="angka">' + rupiah(t.terkumpul) + " / " + rupiah(t.target) +
        '</span></div><div class="bar-luar"><div class="bar-dalam" style="width:' + pct + '%"></div></div>' +
        '<div class="kecil">' + pct + "% terkumpul — sisihkan " + rupiah(t.sisihanBulanan) + " per bulan</div></div>";
    }).join("");
  }
  var ringkas = el("tagihan-ringkas");
  if (ringkas) {
    ringkas.innerHTML = "<ul class=\"daftar\">" + belum.slice(0, 3).map(function (t) {
      return '<li><div class="baris"><span><strong>' + t.nama + "</strong> — " + tanggalPanjang(t.jatuhTempo) +
        '</span><span class="angka">' + rupiah(t.jumlah) + " · " + teksSisaHari(sisaHari(t.jatuhTempo)) + "</span></div></li>";
    }).join("") + "</ul>";
  }
}

function renderAmplop() {
  var daftar = hitungAmplop();
  var inputGaji = document.getElementById("input-gaji");
  if (inputGaji) {
    inputGaji.value = keadaan.gaji;
    inputGaji.addEventListener("input", function () {
      var nilai = parseInt(inputGaji.value, 10);
      if (!isNaN(nilai) && nilai >= 100000) { keadaan.gaji = nilai; simpanKeadaan(); gambarUlangAmplop(); }
    });
  }
  var wadah = document.getElementById("daftar-slider");
  if (!wadah) return;
  wadah.innerHTML = daftar.map(function (a) {
    return '<div class="amplop-item"><label for="geser-' + a.id + '"><span class="titik" style="background:' + a.warna +
      '"></span>' + a.nama + ' — <span class="angka" id="nilai-' + a.id + '">' + a.persen + "% · " +
      rupiah(a.anggaran) + "</span></label>" +
      '<input type="range" id="geser-' + a.id + '" min="0" max="100" step="1" value="' + a.persen +
      '" data-amplop="' + a.id + '" aria-label="Persen amplop ' + a.nama + '">' +
      '<div class="kecil">Terpakai <span class="angka">' + rupiah(a.terpakai) + "</span> · sisa <span class=\"angka\">" +
      rupiah(a.sisa) + "</span></div></div>";
  }).join("");
  wadah.querySelectorAll("input[type=range]").forEach(function (geser) {
    geser.addEventListener("input", function () {
      var id = geser.getAttribute("data-amplop");
      var baru = parseInt(geser.value, 10);
      var lama = keadaan.persen[id];
      var selisih = baru - lama;
      if (id !== "sisa") {
        var sisaBaru = keadaan.persen.sisa - selisih;
        if (sisaBaru < 0) {
          baru = lama + keadaan.persen.sisa;
          geser.value = String(baru);
          selisih = baru - lama;
          sisaBaru = 0;
        }
        keadaan.persen.sisa = sisaBaru;
      } else {
        var lain = totalPersen() - keadaan.persen.sisa;
        if (baru + lain > 100) { baru = 100 - lain; geser.value = String(baru); }
      }
      keadaan.persen[id] = baru;
      simpanKeadaan();
      gambarUlangAmplop();
    });
  });
  gambarUlangAmplop();
}

function gambarUlangAmplop() {
  var daftar = hitungAmplop();
  var totalP = document.getElementById("total-persen");
  if (totalP) totalP.textContent = totalPersen() + "%";
  var totalR = document.getElementById("total-rupiah");
  if (totalR) totalR.textContent = rupiah(keadaan.gaji);
  var peringatan = document.getElementById("peringatan-total");
  if (peringatan) {
    peringatan.textContent = totalPersen() === 100
      ? "Total selalu 100% — setiap geseran diambil dari amplop Sisa / Jaga-jaga."
      : "Total " + totalPersen() + "% — geser lagi sampai 100%.";
  }
  daftar.forEach(function (a) {
    var label = document.getElementById("nilai-" + a.id);
    if (label) label.textContent = a.persen + "% · " + rupiah(a.anggaran);
    var geser = document.getElementById("geser-" + a.id);
    if (geser && parseInt(geser.value, 10) !== a.persen) geser.value = String(a.persen);
  });
  var inputGaji = document.getElementById("input-gaji");
  if (inputGaji && parseInt(inputGaji.value, 10) !== keadaan.gaji) inputGaji.value = keadaan.gaji;
}

function hariIniISO() {
  var kini = new Date();
  return kini.getFullYear() + "-" + String(kini.getMonth() + 1).padStart(2, "0") + "-" + String(kini.getDate()).padStart(2, "0");
}

function renderPengeluaran() {
  var pilih = document.getElementById("tx-amplop");
  var daftar = hitungAmplop();
  if (pilih) {
    pilih.innerHTML = daftar.map(function (a) {
      return '<option value="' + a.id + '">' + a.nama + " — sisa " + rupiah(a.sisa) + "</option>";
    }).join("");
  }
  var tanggal = document.getElementById("tx-tanggal");
  if (tanggal && !tanggal.value) {
    var kini = new Date();
    tanggal.value = kini.getFullYear() + "-" + String(kini.getMonth() + 1).padStart(2, "0") + "-" + String(kini.getDate()).padStart(2, "0");
  }
  var saldo = document.getElementById("saldo-cepat");
  function perbaruiSaldo() {
    if (!saldo || !pilih) return;
    var a = daftar.find(function (x) { return x.id === pilih.value; });
    var jumlah = parseInt((document.getElementById("tx-jumlah") || {}).value, 10);
    if (!a) return;
    var teks = "Saldo amplop " + a.nama + " sekarang " + rupiah(a.sisa) + ".";
    if (!isNaN(jumlah) && jumlah > 0) teks += " Setelah dicatat " + rupiah(jumlah) + ", sisa menjadi " + rupiah(a.sisa - jumlah) + ".";
    saldo.textContent = teks;
  }
  if (pilih) pilih.addEventListener("change", perbaruiSaldo);
  var jumlahEl = document.getElementById("tx-jumlah");
  if (jumlahEl) jumlahEl.addEventListener("input", perbaruiSaldo);
  perbaruiSaldo();
  var form = document.getElementById("form-transaksi");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var jumlah = parseInt(jumlahEl.value, 10);
      var ket = document.getElementById("tx-keterangan").value.trim();
      if (isNaN(jumlah) || jumlah <= 0 || !ket) return;
      keadaan.tambahan.push({
        tanggal: tanggal.value || hariIniISO(), amplop: pilih.value, keterangan: ket, jumlah: jumlah, baru: true
      });
      simpanKeadaan();
      form.reset();
      if (tanggal) tanggal.value = hariIniISO();
      renderPengeluaran();
    });
  }
  var filter = "semua";
  var tombolFilter = document.querySelectorAll(".filter-btn");
  function gambarDaftar() {
    var semua = semuaTransaksi().slice().sort(function (a, b) { return a.tanggal < b.tanggal ? 1 : -1; });
    var tampil = filter === "semua" ? semua : semua.filter(function (t) { return t.amplop === filter; });
    var wadah = document.getElementById("daftar-transaksi");
    if (wadah) {
      wadah.innerHTML = tampil.map(function (t) {
        var a = DATA_AWAL.amplop.find(function (x) { return x.id === t.amplop; }) || { nama: t.amplop };
        return '<li><div class="baris"><span><strong>' + t.keterangan + "</strong>" +
          (t.baru ? ' <span class="lencana lunas">Baru</span>' : "") +
          '<br><span class="kecil">' + tanggalPanjang(t.tanggal) + " · " + a.nama + '</span></span>' +
          '<span class="angka">' + rupiah(t.jumlah) + "</span></div></li>";
      }).join("") || "<li>Belum ada transaksi untuk amplop ini.</li>";
    }
    var total = document.getElementById("total-transaksi");
    if (total) total.textContent = rupiah(tampil.reduce(function (s, t) { return s + t.jumlah; }, 0));
    var jumlahTx = document.getElementById("jumlah-transaksi");
    if (jumlahTx) jumlahTx.textContent = String(tampil.length) + " transaksi";
    var saldoAmplop = document.getElementById("saldo-amplop");
    if (saldoAmplop) {
      saldoAmplop.innerHTML = daftar.map(barAmplop).join("");
    }
    perbaruiSaldo();
  }
  tombolFilter.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      filter = tombol.getAttribute("data-filter");
      tombolFilter.forEach(function (b) { b.setAttribute("aria-pressed", b === tombol ? "true" : "false"); });
      gambarDaftar();
    });
  });
  gambarDaftar();
}

function renderTagihan() {
  var wadah = document.getElementById("daftar-tagihan");
  var total = DATA_AWAL.tagihan.reduce(function (s, t) { return s + t.jumlah; }, 0);
  var terbayar = DATA_AWAL.tagihan.filter(function (t) { return keadaan.dibayar.indexOf(t.id) !== -1; })
    .reduce(function (s, t) { return s + t.jumlah; }, 0);
  function isi(id, teks) { var el = document.getElementById(id); if (el) el.textContent = teks; }
  isi("total-komitmen", rupiah(total));
  isi("terbayar-total", rupiah(terbayar));
  isi("sisa-komitmen", rupiah(total - terbayar));
  var belum = DATA_AWAL.tagihan.filter(function (t) { return keadaan.dibayar.indexOf(t.id) === -1; })
    .sort(function (a, b) { return a.jatuhTempo < b.jatuhTempo ? -1 : 1; });
  isi("tagihan-terdekat", belum.length
    ? belum[0].nama + " — " + rupiah(belum[0].jumlah) + ", " + teksSisaHari(sisaHari(belum[0].jatuhTempo))
    : "Semua tagihan sudah dibayar.");
  if (wadah) {
    var urut = DATA_AWAL.tagihan.slice().sort(function (a, b) { return a.jatuhTempo < b.jatuhTempo ? -1 : 1; });
    wadah.innerHTML = urut.map(function (t) {
      var sudah = keadaan.dibayar.indexOf(t.id) !== -1;
      var d = sisaHari(t.jatuhTempo);
      var lencana = sudah ? '<span class="lencana lunas">Sudah dibayar</span>'
        : (d <= 3 ? '<span class="lencana bahaya">' + teksSisaHari(d) + "</span>"
        : '<span class="lencana">' + teksSisaHari(d) + "</span>");
      return '<li><div class="baris"><span><strong>' + t.nama + "</strong> " + lencana +
        '<br><span class="kecil">Jatuh tempo ' + tanggalPanjang(t.jatuhTempo) + '</span></span>' +
        '<span class="angka">' + rupiah(t.jumlah) + '</span></div>' +
        '<div class="tombol-baris"><button type="button" class="sekunder tombol-bayar" data-tagihan="' + t.id + '">' +
        (sudah ? "Batalkan tanda dibayar" : "Tandai sudah dibayar") + "</button></div></li>";
    }).join("");
    wadah.querySelectorAll(".tombol-bayar").forEach(function (tombol) {
      tombol.addEventListener("click", function () {
        var id = tombol.getAttribute("data-tagihan");
        var i = keadaan.dibayar.indexOf(id);
        if (i === -1) keadaan.dibayar.push(id); else keadaan.dibayar.splice(i, 1);
        simpanKeadaan();
        renderTagihan();
      });
    });
  }
}

function renderGrafik() {
  var daftar = hitungAmplop();
  var alokasi = document.getElementById("donut-alokasi");
  if (alokasi) alokasi.innerHTML = donutSVG(daftar.map(function (a) {
    return { warna: a.warna, nilai: a.anggaran, label: a.nama };
  }), "Alokasi");
  var legendaA = document.getElementById("legenda-alokasi");
  if (legendaA) legendaA.innerHTML = legendaHTML(daftar.map(function (a) {
    return { warna: a.warna, nilai: a.anggaran, label: a.nama + " " + a.persen + "%" };
  }));
  var realisasi = document.getElementById("donut-realisasi");
  if (realisasi) realisasi.innerHTML = donutSVG(daftar.map(function (a) {
    return { warna: a.warna, nilai: a.terpakai, label: a.nama };
  }), "Terpakai");
  var legendaR = document.getElementById("legenda-realisasi");
  if (legendaR) legendaR.innerHTML = legendaHTML(daftar.map(function (a) {
    return { warna: a.warna, nilai: a.terpakai, label: a.nama };
  }));
  var batang = document.getElementById("batang-perbandingan");
  if (batang) {
    batang.innerHTML = daftar.map(function (a) {
      var pakai = a.anggaran > 0 ? Math.min(100, Math.round(a.terpakai / a.anggaran * 100)) : 0;
      var kelas = kelasSisa(a) === "bahaya" ? "bahaya" : (kelasSisa(a) === "waspada" ? "waspada" : "");
      return '<div class="batangan"><div class="batang-label"><span><span class="titik" style="background:' + a.warna +
        '"></span>' + a.nama + '</span><span class="angka">' + rupiah(a.terpakai) + " dari " + rupiah(a.anggaran) +
        " (" + pakai + "%)</span></div>" +
        '<div class="batang-rel"><div class="batang-isi ' + kelas + '" style="width:' + pakai + "%;background:" + a.warna + '"></div></div></div>';
    }).join("");
  }
  var tabel = document.getElementById("tabel-grafik");
  if (tabel) {
    tabel.innerHTML = "<table><thead><tr><th>Amplop</th><th class=\"angka\">Alokasi</th><th class=\"angka\">Terpakai</th><th class=\"angka\">Sisa</th></tr></thead><tbody>" +
      daftar.map(function (a) {
        return "<tr><td>" + a.nama + "</td><td class=\"angka\">" + rupiah(a.anggaran) + "</td><td class=\"angka\">" +
          rupiah(a.terpakai) + "</td><td class=\"angka\">" + rupiah(a.sisa) + "</td></tr>";
      }).join("") + "</tbody></table>";
  }
}

function renderSimulasi() {
  var potong = keadaan.potong;
  var geser = document.getElementById("slider-turun");
  var label = document.getElementById("label-turun");
  function gambar() {
    var gajiBaru = Math.round(keadaan.gaji * (100 - potong) / 100);
    var daftar = hitungAmplop();
    if (label) label.textContent = "Gaji turun " + potong + "% — dari " + rupiah(keadaan.gaji) + " menjadi " + rupiah(gajiBaru);
    if (geser && parseInt(geser.value, 10) !== potong) geser.value = String(potong);
    var isi = function (id, teks) { var el = document.getElementById(id); if (el) el.textContent = teks; };
    isi("gaji-baru", rupiah(gajiBaru));
    isi("gaji-normal", rupiah(keadaan.gaji));
    var wajibTetap = WAJIB.reduce(function (s, id) {
      var a = DATA_AWAL.amplop.find(function (x) { return x.id === id; });
      return s + Math.round(DATA_AWAL.gaji * a.persen / 100);
    }, 0);
    var untukLain = gajiBaru - wajibTetap;
    var normalLain = keadaan.gaji - wajibTetap;
    var tabelNormal = document.getElementById("tabel-normal");
    if (tabelNormal) {
      tabelNormal.innerHTML = "<table><thead><tr><th>Amplop</th><th class=\"angka\">Normal</th></tr></thead><tbody>" +
        daftar.map(function (a) { return "<tr><td>" + a.nama + "</td><td class=\"angka\">" + rupiah(a.anggaran) + "</td></tr>"; }).join("") +
        "</tbody></table>";
    }
    var tabelTurun = document.getElementById("tabel-turun");
    if (tabelTurun) {
      tabelTurun.innerHTML = "<table><thead><tr><th>Amplop</th><th class=\"angka\">Gaji turun " + potong + "%</th></tr></thead><tbody>" +
        daftar.map(function (a) {
          return "<tr><td>" + a.nama + "</td><td class=\"angka\">" + rupiah(Math.round(gajiBaru * a.persen / 100)) + "</td></tr>";
        }).join("") + "</tbody></table>";
    }
    var kesimpulan = document.getElementById("kesimpulan-simulasi");
    if (kesimpulan) {
      var teks = "Kebutuhan wajib (Makan, Transport, Listrik & Air, Sekolah, Cicilan) tetap " + rupiah(wajibTetap) +
        " karena harga tidak ikut turun. Dari gaji baru " + rupiah(gajiBaru) + ", tersisa " + rupiah(untukLain) +
        " untuk Arisan, Darurat, Pulsa, Kesehatan, Hiburan, dan Sisa — normalnya " + rupiah(normalLain) + ".";
      if (untukLain < normalLain) {
        var kurang = normalLain - untukLain;
        var potongan = [
          { nama: "Hiburan dihentikan dulu", jumlah: Math.round(keadaan.gaji * 2 / 100) },
          { nama: "Sisa / Jaga-jaga dipakai", jumlah: Math.round(keadaan.gaji * 1 / 100) },
          { nama: "Pulsa dipangkas separuh", jumlah: Math.round(keadaan.gaji * 3 / 100 / 2) },
          { nama: "Arisan ditunda sebulan", jumlah: Math.round(keadaan.gaji * 5 / 100) },
          { nama: "Tabungan Darurat dijeda", jumlah: Math.round(keadaan.gaji * 5 / 100) }
        ];
        var dipilih = [], terkumpul = 0;
        potongan.forEach(function (p) {
          if (terkumpul < kurang) { dipilih.push(p); terkumpul += p.jumlah; }
        });
        teks += " Kekurangan " + rupiah(kurang) + ". Potong dulu, berurutan: " +
          dipilih.map(function (p) { return p.nama + " (" + rupiah(p.jumlah) + ")"; }).join(", ") +
          " — menutup " + rupiah(terkumpul) + ".";
      } else {
        teks += " Masih cukup tanpa memotong apa pun.";
      }
      kesimpulan.textContent = teks;
    }
  }
  if (geser) {
    geser.value = String(potong);
    geser.addEventListener("input", function () {
      potong = parseInt(geser.value, 10);
      keadaan.potong = potong;
      simpanKeadaan();
      gambar();
    });
  }
  document.querySelectorAll("[data-potong]").forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      potong = parseInt(tombol.getAttribute("data-potong"), 10);
      keadaan.potong = potong;
      simpanKeadaan();
      gambar();
    });
  });
  gambar();
}

document.addEventListener("DOMContentLoaded", function () {
  tandaiNav();
  pasangReset();
  var halaman = document.body.getAttribute("data-halaman") || "index";
  if (halaman === "index") renderDasbor();
  else if (halaman === "amplop") renderAmplop();
  else if (halaman === "pengeluaran") renderPengeluaran();
  else if (halaman === "tagihan") renderTagihan();
  else if (halaman === "grafik") renderGrafik();
  else if (halaman === "simulasi") renderSimulasi();
});
