const dataStok = [
  {
    sku: 'KBX-BOX-01',
    nama: 'Kardus Packing Standar & Lakban',
    kategori: 'Barang Ringan (< 1 kg)',
    rak: 'Rak A-01',
    stok: 420,
    status: 'Tersedia'
  },
  {
    sku: 'KBX-DOC-04',
    nama: 'Amplop Bubble & Pouch Dokumen',
    kategori: 'Barang Ringan (< 1 kg)',
    rak: 'Rak A-03',
    stok: 310,
    status: 'Tersedia'
  },
  {
    sku: 'KBX-STD-12',
    nama: 'Paket Perlengkapan Kantor Cabang',
    kategori: 'Barang Sedang (1 - 5 kg)',
    rak: 'Rak B-02',
    stok: 185,
    status: 'Tersedia'
  },
  {
    sku: 'KBX-PRT-08',
    nama: 'Printer Thermal Resi & Kertas Label',
    kategori: 'Barang Sedang (1 - 5 kg)',
    rak: 'Rak B-05',
    stok: 24,
    status: 'Menipis'
  },
  {
    sku: 'KBX-HVY-19',
    nama: 'Kardus Induk Elektronik & Sparepart',
    kategori: 'Barang Berat (5 - 20 kg)',
    rak: 'Rak C-01',
    stok: 140,
    status: 'Tersedia'
  },
  {
    sku: 'KBX-CRG-25',
    nama: 'Muatan Palet Logistik & Timbangan',
    kategori: 'Barang Kargo (> 20 kg)',
    rak: 'Zona D-02',
    stok: 18,
    status: 'Menipis'
  }
];

const tarifDasar = {
  'Barang Ringan (< 1 kg)': 12000,
  'Barang Sedang (1 - 5 kg)': 24000,
  'Barang Berat (5 - 20 kg)': 48000,
  'Barang Kargo (> 20 kg)': 95000
};

const pengaliLayanan = {
  'Kilat Express (1 Hari)': 1.5,
  'Reguler (2-3 Hari)': 1,
  'Ambil di Gudang': 0
};

const dataResi = {
  'KBX-202601': {
    pemesan: 'Cabang Bandung Utara',
    barang: '5 unit Barang Sedang (1 - 5 kg)',
    layanan: 'Kilat Express (1 Hari)',
    status: 'Dalam Perjalanan Kurir',
    badgeClass: 'bg-warning text-dark',
    riwayat: [
      { waktu: 'Hari ini, 14:15', ket: 'Kurir armada motor sedang menuju alamat tujuan', done: true },
      { waktu: 'Hari ini, 09:40', ket: 'Paket selesai disortir di Hub Pusat Nusantara', done: true },
      { waktu: 'Kemarin, 17:10', ket: 'Barang diambil dari Rak B-02 & selesai packing', done: true }
    ]
  },
  'KBX-202602': {
    pemesan: 'Cabang Surabaya Timur',
    barang: '12 unit Barang Ringan (< 1 kg)',
    layanan: 'Reguler (2-3 Hari)',
    status: 'Terkirim & Diterima',
    badgeClass: 'bg-success text-white',
    riwayat: [
      { waktu: 'Hari ini, 11:05', ket: 'Paket diterima oleh Ibu Rina (PIC Cabang)', done: true },
      { waktu: 'Kemarin, 19:30', ket: 'Tiba di gudang sortir kota tujuan', done: true },
      { waktu: '2 hari lalu, 10:00', ket: 'Pesanan dicatat dan dikemas di gudang pusat', done: true }
    ]
  }
};

const riwayatPesanan = [];

const navbar = document.getElementById('mainNavbar');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const navbarMenu = document.getElementById('navbarMenu');
const formPemesanan = document.getElementById('formPemesanan');
const alertPesanan = document.getElementById('alertPesanan');
const pesanSukses = document.getElementById('pesanSukses');
const tutupAlert = document.getElementById('tutupAlert');
const tabelStokBody = document.getElementById('tabelStokBody');
const stokKosong = document.getElementById('stokKosong');
const cariStok = document.getElementById('cariStok');
const filterButtons = document.querySelectorAll('.btn-filter');
const pilihBarang = document.getElementById('pilihBarang');
const jumlahBarang = document.getElementById('jumlahBarang');
const layananKirim = document.getElementById('layananKirim');
const catatanInput = document.getElementById('catatan');
const ringkasanBarang = document.getElementById('ringkasanBarang');
const ringkasanJumlah = document.getElementById('ringkasanJumlah');
const ringkasanLayanan = document.getElementById('ringkasanLayanan');
const estimasiBiaya = document.getElementById('estimasiBiaya');
const daftarRiwayat = document.getElementById('daftarRiwayat');
const jumlahRiwayat = document.getElementById('jumlahRiwayat');
const formLacak = document.getElementById('formLacak');
const inputResi = document.getElementById('inputResi');
const hasilLacak = document.getElementById('hasilLacak');
const carouselEl = document.getElementById('carouselGaleri');
const thumbBtns = document.querySelectorAll('.thumb-btn');

let filterAktif = 'all';

function formatRupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

function renderStok() {
  const query = cariStok.value.trim().toLowerCase();
  const hasil = dataStok.filter(function (item) {
    const cocokFilter = filterAktif === 'all' || item.status === filterAktif;
    const cocokCari =
      item.nama.toLowerCase().includes(query) ||
      item.sku.toLowerCase().includes(query) ||
      item.kategori.toLowerCase().includes(query);
    return cocokFilter && cocokCari;
  });

  tabelStokBody.innerHTML = '';

  if (hasil.length === 0) {
    stokKosong.classList.remove('d-none');
    return;
  }

  stokKosong.classList.add('d-none');

  hasil.forEach(function (item) {
    const tr = document.createElement('tr');

    const tdSku = document.createElement('td');
    tdSku.className = 'ps-4 font-mono small fw-semibold text-navy';
    tdSku.textContent = item.sku;

    const tdNama = document.createElement('td');
    tdNama.className = 'fw-semibold text-navy';
    tdNama.textContent = item.nama;

    const tdKategori = document.createElement('td');
    tdKategori.className = 'small text-muted';
    tdKategori.textContent = item.kategori;

    const tdRak = document.createElement('td');
    tdRak.className = 'small font-mono text-muted';
    tdRak.textContent = item.rak;

    const tdStok = document.createElement('td');
    tdStok.className = 'fw-bold text-navy';
    tdStok.textContent = item.stok + ' unit';

    const tdStatus = document.createElement('td');
    const badge = document.createElement('span');
    badge.className =
      item.status === 'Tersedia'
        ? 'badge rounded-pill bg-success bg-opacity-10 text-success px-2 py-1'
        : 'badge rounded-pill bg-warning bg-opacity-25 text-warning-dark px-2 py-1';
    badge.textContent = item.status;
    tdStatus.appendChild(badge);

    const tdAksi = document.createElement('td');
    tdAksi.className = 'text-end pe-4';
    const btnPesan = document.createElement('button');
    btnPesan.type = 'button';
    btnPesan.className = 'btn btn-sm btn-outline-navy rounded-pill px-3 fw-semibold';
    btnPesan.textContent = 'Pilih';
    btnPesan.addEventListener('click', function () {
      pilihBarang.value = item.kategori;
      catatanInput.value = 'SKU: ' + item.sku + ' (' + item.nama + ')';
      updateRingkasan();
      document.getElementById('pemesanan').scrollIntoView({ behavior: 'smooth' });
    });
    tdAksi.appendChild(btnPesan);

    tr.appendChild(tdSku);
    tr.appendChild(tdNama);
    tr.appendChild(tdKategori);
    tr.appendChild(tdRak);
    tr.appendChild(tdStok);
    tr.appendChild(tdStatus);
    tr.appendChild(tdAksi);

    tabelStokBody.appendChild(tr);
  });
}

function updateRingkasan() {
  const barang = pilihBarang.value;
  const jumlah = Math.max(1, parseInt(jumlahBarang.value, 10) || 1);
  const layanan = layananKirim.value;

  ringkasanBarang.textContent = barang || 'Belum dipilih';
  ringkasanJumlah.textContent = jumlah + ' unit';
  ringkasanLayanan.textContent = layanan;

  if (!barang || !tarifDasar[barang]) {
    estimasiBiaya.textContent = 'Rp 0';
    return;
  }

  const total = Math.round(tarifDasar[barang] * jumlah * pengaliLayanan[layanan]);
  estimasiBiaya.textContent = total === 0 ? 'Gratis (Ambil Sendiri)' : formatRupiah(total);
}

function renderRiwayatPesanan() {
  jumlahRiwayat.textContent = String(riwayatPesanan.length);
  daftarRiwayat.innerHTML = '';

  if (riwayatPesanan.length === 0) {
    const p = document.createElement('p');
    p.className = 'text-muted small mb-0';
    p.textContent = 'Belum ada pesanan pada sesi ini.';
    daftarRiwayat.appendChild(p);
    return;
  }

  riwayatPesanan.slice(0, 4).forEach(function (order) {
    const item = document.createElement('div');
    item.className = 'p-25 rounded-3 border bg-light d-flex justify-content-between align-items-center gap-2';

    const info = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'fw-bold small text-navy font-mono';
    title.textContent = order.resi;

    const sub = document.createElement('div');
    sub.className = 'text-muted fs-xxs';
    sub.textContent = order.pemesan + ' • ' + order.jumlah + ' unit';

    info.appendChild(title);
    info.appendChild(sub);

    const btnCek = document.createElement('button');
    btnCek.type = 'button';
    btnCek.className = 'btn btn-sm btn-light border rounded-pill fs-xxs fw-semibold';
    btnCek.textContent = 'Lacak';
    btnCek.addEventListener('click', function () {
      inputResi.value = order.resi;
      tampilkanResi(order.resi);
      document.getElementById('lacak').scrollIntoView({ behavior: 'smooth' });
    });

    item.appendChild(info);
    item.appendChild(btnCek);
    daftarRiwayat.appendChild(item);
  });
}

function tampilkanResi(kodeInput) {
  const kode = kodeInput.trim().toUpperCase();
  const data = dataResi[kode];
  hasilLacak.classList.remove('d-none');
  hasilLacak.innerHTML = '';

  if (!data) {
    const alert = document.createElement('div');
    alert.className = 'text-danger small fw-semibold mb-0';
    alert.innerHTML = '<i class="bi bi-exclamation-circle me-1"></i>';
    alert.appendChild(document.createTextNode('Nomor resi "' + kode + '" tidak ditemukan. Coba KBX-202601 atau KBX-202602.'));
    hasilLacak.appendChild(alert);
    return;
  }

  const header = document.createElement('div');
  header.className = 'd-flex flex-wrap justify-content-between align-items-center gap-2 pb-3 mb-3 border-bottom';

  const left = document.createElement('div');
  const resiLabel = document.createElement('div');
  resiLabel.className = 'font-mono fw-bold text-navy';
  resiLabel.textContent = kode;
  const meta = document.createElement('div');
  meta.className = 'text-muted fs-xxs';
  meta.textContent = data.pemesan + ' • ' + data.barang + ' (' + data.layanan + ')';
  left.appendChild(resiLabel);
  left.appendChild(meta);

  const statusBadge = document.createElement('span');
  statusBadge.className = 'badge rounded-pill px-3 py-2 ' + data.badgeClass;
  statusBadge.textContent = data.status;

  header.appendChild(left);
  header.appendChild(statusBadge);
  hasilLacak.appendChild(header);

  const timeline = document.createElement('div');
  data.riwayat.forEach(function (step) {
    const row = document.createElement('div');
    row.className = 'timeline-step pb-3' + (step.done ? ' done' : '');

    const dot = document.createElement('span');
    dot.className = 'timeline-dot';

    const waktu = document.createElement('div');
    waktu.className = 'fs-xxs text-muted fw-semibold';
    waktu.textContent = step.waktu;

    const ket = document.createElement('div');
    ket.className = 'small text-navy';
    ket.textContent = step.ket;

    row.appendChild(dot);
    row.appendChild(waktu);
    row.appendChild(ket);
    timeline.appendChild(row);
  });

  hasilLacak.appendChild(timeline);
}

cariStok.addEventListener('input', renderStok);

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterButtons.forEach(function (b) {
      b.classList.remove('active');
    });
    this.classList.add('active');
    filterAktif = this.getAttribute('data-filter');
    renderStok();
  });
});

[pilihBarang, jumlahBarang, layananKirim].forEach(function (el) {
  el.addEventListener('change', updateRingkasan);
  el.addEventListener('input', updateRingkasan);
});

tutupAlert.addEventListener('click', function () {
  alertPesanan.classList.add('d-none');
  alertPesanan.classList.remove('d-flex');
});

formPemesanan.addEventListener('submit', function (event) {
  event.preventDefault();

  const nama = document.getElementById('namaPemesan').value.trim();
  const barang = pilihBarang.value;
  const jumlah = parseInt(jumlahBarang.value, 10) || 1;
  const layanan = layananKirim.value;
  const resiBaru = 'KBX-' + Math.floor(202603 + Math.random() * 8999);

  dataResi[resiBaru] = {
    pemesan: nama,
    barang: jumlah + ' unit ' + barang,
    layanan: layanan,
    status: 'Menunggu Penjemputan Gudang',
    badgeClass: 'bg-brand text-white',
    riwayat: [
      { waktu: 'Baru saja', ket: 'Pesanan dicatat dan nomor resi diterbitkan sistem', done: true },
      { waktu: 'Estimasi +30 mnt', ket: 'Petugas gudang menyiapkan & memeriksa stok barang', done: false }
    ]
  };

  riwayatPesanan.unshift({
    resi: resiBaru,
    pemesan: nama,
    jumlah: jumlah
  });

  pesanSukses.textContent =
    'Pesanan atas nama ' + nama + ' (' + jumlah + ' unit ' + barang + ' via ' + layanan + ') tercatat dengan nomor resi ' + resiBaru + '.';
  alertPesanan.classList.remove('d-none');
  alertPesanan.classList.add('d-flex');

  renderRiwayatPesanan();
  formPemesanan.reset();
  updateRingkasan();
});

formPemesanan.addEventListener('reset', function () {
  setTimeout(updateRingkasan, 0);
});

formLacak.addEventListener('submit', function (event) {
  event.preventDefault();
  tampilkanResi(inputResi.value);
});

document.querySelectorAll('.sample-resi').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const resi = this.getAttribute('data-resi');
    inputResi.value = resi;
    tampilkanResi(resi);
  });
});

if (carouselEl) {
  carouselEl.addEventListener('slid.bs.carousel', function (event) {
    thumbBtns.forEach(function (btn, idx) {
      btn.classList.toggle('active', idx === event.to);
    });
  });
}

window.addEventListener('scroll', function () {
  navbar.classList.toggle('scrolled', window.scrollY > 16);
});

const sections = document.querySelectorAll('main section[id]');
const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  },
  { rootMargin: '-35% 0px -55% 0px' }
);

sections.forEach(function (sec) {
  observer.observe(sec);
});

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    if (navbarMenu.classList.contains('show') && window.bootstrap) {
      const collapse = window.bootstrap.Collapse.getOrCreateInstance(navbarMenu);
      collapse.hide();
    }
  });
});

renderStok();
updateRingkasan();
renderRiwayatPesanan();
tampilkanResi('KBX-202601');
