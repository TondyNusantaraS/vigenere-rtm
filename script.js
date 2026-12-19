/* ==========================================================
   script.js  -  Logika halaman Sandi Vigenère

   Daftar isi:
   1. Kamus teks (Indonesia dan Inggris)
   2. Variabel dan fungsi bantu
   3. Menghitung sandi (enkripsi / dekripsi)
   4. Menampilkan hasil, tabel langkah, dan tabula recta
   5. Mengisi teks halaman sesuai bahasa
   6. Event: klik tombol dan ketikan
   7. Background hujan biner
   ========================================================== */


/* ---------- 1. KAMUS TEKS ----------
   Semua tulisan di halaman ada di sini. Nama kunci (misalnya "hero_1")
   cocok dengan atribut data-t="hero_1" di index.html.
   Mau ubah tulisan? Cukup edit di sini. */
const TEKS = {

  id: {
    // Navigasi dan judul
    nav_cipher: 'Cipher',
    nav_sejarah: 'Sejarah',
    nav_fakta: 'Fakta',
    hero_1: 'SANDI',
    hero_2: 'VIGENÈRE.',
    hero_3: 'LANGKAH DEMI LANGKAH.',
    hero_paragraf: 'Sandi Vigenère adalah sandi substitusi polialfabetik, yaitu metode enkripsi klasik yang mengganti setiap huruf pesan dengan huruf lain memakai sebuah kata kunci.',
    btn_coba: 'Coba sekarang',
    btn_sejarah: 'Lihat sejarah',

    // Form
    mode_enkripsi: 'Enkripsi',
    mode_dekripsi: 'Dekripsi',
    label_teks: 'Teks',
    label_kunci: 'Kunci',
    label_nonhuruf: 'Karakter non-huruf',
    opsi_biarkan: 'Biarkan, kunci tidak maju',
    opsi_buang: 'Buang dari hasil',
    label_hasil: 'Hasil',
    tombol_salin: 'Salin',
    tombol_tersalin: 'Tersalin',

    // Panel langkah
    judul_langkah: 'LANGKAH PERHITUNGAN',
    tab_tabel: 'Tabel',
    tab_tabula: 'Tabula recta',
    rumus_enkripsi: 'C = (P + K) mod 26',
    rumus_dekripsi: 'P = (C − K) mod 26',
    huruf_ke: 'Huruf {n} dari {t}',
    err_kunci: 'Kunci harus berisi minimal satu huruf.',
    err_teks: 'Ketik teks untuk melihat langkahnya.',
    sebelumnya: 'Sebelumnya',
    berikutnya: 'Berikutnya',

    // Label baris di tabel langkah
    baris_teks: 'Teks (P)',
    baris_sandi: 'Sandi (C)',
    baris_angka_p: 'Angka P',
    baris_angka_c: 'Angka C',
    baris_kunci: 'Kunci (K)',
    baris_angka_k: 'Angka K',
    baris_tambah: 'P + K',
    baris_kurang: 'C − K',
    baris_mod: 'mod 26',
    baris_hasil_c: 'Hasil (C)',
    baris_hasil_p: 'Hasil (P)',

    // Teks berjalan dan fakta
    ticker_cap: '“Sandi yang tak terpecahkan” (bahasa Prancis)',
    fakta_1: 'FAKTA',
    fakta_2: 'SINGKAT',
    fakta_list: [
      ['1553', 'Bellaso pertama kali menjelaskan sandi ini'],
      ['1863', 'Kasiski menerbitkan cara umum memecahkannya'],
      ['26', 'alfabet sandi yang dipakai bergantian lewat kata kunci']
    ],

    // Sejarah
    sej_1: 'SEJARAH',
    sej_2: 'SANDI YANG',
    sej_3: 'TAK TERPECAHKAN.',
    sej_paragraf: 'Sandi ini dikenal sebagai Vigenère, padahal Giovan Battista Bellaso yang menjelaskannya pada 1553. Nama itu melekat karena salah atribusi pada abad ke-19. Hampir tiga abad ia dijuluki le chiffre indéchiffrable, sampai akhirnya terpecahkan.',
    timeline: [
      ['1553', 'Bellaso menjelaskannya', 'Giovan Battista Bellaso menulisnya dalam buku La cifra del Sig. Giovan Battista Bellaso.'],
      ['1586', 'Vigenère menerbitkan sandinya', 'Blaise de Vigenère menerbitkan Traicté des chiffres, yang memuat sistem autokey buatannya.'],
      ['1854', 'Babbage memecahkannya', 'Charles Babbage memecahkan variannya, tetapi tidak pernah mempublikasikannya.'],
      ['1861–1865', 'Dipakai di medan perang', 'Pihak Konfederasi memakai cakram sandi kuningan untuk menerapkan Vigenère dalam Perang Saudara AS.'],
      ['1863', 'Kasiski menerbitkan metodenya', 'Friedrich Kasiski menjadi orang pertama yang menerbitkan cara umum memecahkan sandi ini.']
    ],
    nama_1: 'Kekurangan',
    nama_2: 'Vigènere.',
    nama_paragraf: 'Kata kunci Vigenère yang berulang membuat pola tertentu tetap muncul dalam teks sandi. Jika panjang kunci berhasil diketahui, teks dapat dipecah menjadi beberapa sandi Caesar dan dianalisis dengan frekuensi huruf. Karena itu, sandi ini rentan terhadap analisis kriptografi, terutama untuk pesan panjang.',
    contoh_judul: 'Contoh',
    contoh_paragraf: 'Kunci LEMON diulang untuk mengenkripsi teks. Pada pesan panjang, pengulangan kunci dapat meninggalkan pola yang membantu analisis.',
    contoh_sandi: 'ATTACKXXXXATTACK + LEMON → LXFOPVBJLKLXFOPVR.......dst',
    footer: 'Sumber: Wikipedia (Vigenère cipher); Michigan Technological University (The Vigenère Cipher: Introduction); Kaspersky (Infosec history). '
  },

  en: {
    // Navigasi dan judul
    nav_cipher: 'Cipher',
    nav_sejarah: 'History',
    nav_fakta: 'Facts',
    hero_1: 'VIGENÈRE',
    hero_2: 'CIPHER.',
    hero_3: 'STEP BY STEP.',
    hero_paragraf: 'A substitution cipher that uses a repeating keyword to encrypt and decrypt messages.',
    btn_coba: 'Try it now',
    btn_sejarah: 'See the history',

    // Form
    mode_enkripsi: 'Encrypt',
    mode_dekripsi: 'Decrypt',
    label_teks: 'Text',
    label_kunci: 'Key',
    label_nonhuruf: 'Non-letter characters',
    opsi_biarkan: 'Keep them, key does not advance',
    opsi_buang: 'Remove from result',
    label_hasil: 'Result',
    tombol_salin: 'Copy',
    tombol_tersalin: 'Copied',

    // Panel langkah
    judul_langkah: 'CALCULATION STEPS',
    tab_tabel: 'Table',
    tab_tabula: 'Tabula recta',
    rumus_enkripsi: 'C = (P + K) mod 26',
    rumus_dekripsi: 'P = (C − K) mod 26',
    huruf_ke: 'Letter {n} of {t}',
    err_kunci: 'The key must contain at least one letter.',
    err_teks: 'Type some text to see the steps.',
    sebelumnya: 'Previous',
    berikutnya: 'Next',

    // Label baris di tabel langkah
    baris_teks: 'Text (P)',
    baris_sandi: 'Cipher (C)',
    baris_angka_p: 'P value',
    baris_angka_c: 'C value',
    baris_kunci: 'Key (K)',
    baris_angka_k: 'K value',
    baris_tambah: 'P + K',
    baris_kurang: 'C − K',
    baris_mod: 'mod 26',
    baris_hasil_c: 'Result (C)',
    baris_hasil_p: 'Result (P)',

    // Teks berjalan dan fakta
    ticker_cap: '“The indecipherable cipher” (French)',
    fakta_1: 'QUICK',
    fakta_2: 'FACTS',
    fakta_list: [
      ['1553', 'Bellaso first described the cipher'],
      ['1863', 'Kasiski published a general method to break it'],
      ['26', 'cipher alphabets used in turn through the keyword']
    ],

    // Sejarah
    sej_1: 'HISTORY',
    sej_2: 'OF THE',
    sej_3: 'UNBREAKABLE CIPHER.',
    sej_paragraf: 'The cipher is known as Vigenère’s, yet Giovan Battista Bellaso described it in 1553. The name stuck through a 19th-century misattribution. For nearly three centuries it was called le chiffre indéchiffrable, until it was finally broken.',
    timeline: [
      ['1553', 'Bellaso describes it', 'Giovan Battista Bellaso wrote it up in his book La cifra del Sig. Giovan Battista Bellaso.'],
      ['1586', 'Vigenère publishes his cipher', 'Blaise de Vigenère publishes Traicté des chiffres, which includes his own autokey system.'],
      ['1854', 'Babbage breaks it', 'Charles Babbage breaks a variant of the cipher but never publishes his work.'],
      ['1861–1865', 'Used on the battlefield', 'The Confederacy uses a brass cipher disk to apply Vigenère in the American Civil War.'],
      ['1863', 'Kasiski publishes his method', 'Friedrich Kasiski is the first to publish a general method for breaking the cipher.']
    ],
    nama_1: 'The weakness of',
    nama_2: 'Vigenère.',
    nama_paragraf: 'Vigenère’s repeating key causes patterns to appear in the ciphertext. Once the key length is identified, the text can be split into several Caesar ciphers and analyzed using letter frequencies. This makes the cipher vulnerable to cryptanalysis, especially for long messages.',
    contoh_judul: 'Example',
    contoh_paragraf: 'The key LEMON repeats to encrypt the text. In a long message, this repetition can leave patterns that help cryptanalysis.',
    contoh_sandi: 'ATTACKXXXXATTACK + LEMON → LXFOPVBJLKLXFOPVR......etc',
    footer: 'Sources: Wikipedia (Vigenère cipher); Michigan Technological University (The Vigenère Cipher: Introduction); Kaspersky (Infosec history).'
  }
};


/* ---------- 2. VARIABEL DAN FUNGSI BANTU ---------- */

// Singkatan untuk document.getElementById
const $ = id => document.getElementById(id);

// Angka 0-25 jadi huruf A-Z (0 = A, 1 = B, dst)
const angkaKeHuruf = n => String.fromCharCode(65 + n);

// Keadaan halaman saat ini
let bahasa = 'id';        // 'id' atau 'en'
let mode = 'enkripsi';    // 'enkripsi' atau 'dekripsi'
let tampilan = 'tabel';   // 'tabel' atau 'tabula'
let langkahAktif = 0;     // indeks huruf yang sedang disorot
let langkah = [];         // rincian perhitungan tiap huruf
let hasil = '';           // teks hasil akhir

// Pilih bahasa awal: pakai yang tersimpan, kalau belum ada ikuti bahasa browser
try {
  const simpanan = localStorage.getItem('vg-lang');
  if (simpanan && TEKS[simpanan]) {
    bahasa = simpanan;
  } else if (!/^id/i.test(navigator.language || '')) {
    bahasa = 'en';
  }
} catch (e) { /* localStorage tidak tersedia, abaikan */ }

// Kamus teks untuk bahasa yang sedang aktif
const teks = () => TEKS[bahasa];


/* ---------- 3. MENGHITUNG SANDI ----------
   Rumus enkripsi: C = (P + K) mod 26
   Rumus dekripsi: P = (C − K) mod 26
   P = angka huruf asli, K = angka huruf kunci, C = angka huruf sandi. */
function hitungSandi() {
  const dekripsi = mode === 'dekripsi';
  const biarkanNonHuruf = $('opt').value === 'keep';

  // Ambil huruf dari kunci saja (buang spasi, angka, aksen), lalu ubah jadi angka 0-25
  const kunci = [...$('key').value.normalize('NFD')]
    .filter(c => /[A-Za-z]/.test(c))
    .map(c => c.toUpperCase().charCodeAt(0) - 65);

  langkah = [];
  hasil = '';
  let posisiKunci = 0;   // huruf kunci ke berapa yang dipakai sekarang

  if (!kunci.length) return kunci;   // tanpa kunci tidak ada yang dihitung

  for (const karakter of $('txt').value) {
    // Buang aksen supaya "é" dihitung sebagai "e"
    const dasar = karakter.normalize('NFD').charAt(0);

    if (/[A-Za-z]/.test(dasar)) {
      const besar = dasar.toUpperCase();
      const p = besar.charCodeAt(0) - 65;                 // angka huruf teks
      const k = kunci[posisiKunci++ % kunci.length];      // angka huruf kunci (diulang)
      const jumlah = dekripsi ? p - k : p + k;            // sebelum mod
      const mod = ((jumlah % 26) + 26) % 26;              // mod 26 (aman untuk angka negatif)
      const hurufHasil = angkaKeHuruf(mod);

      // Pertahankan huruf besar / kecil seperti aslinya
      hasil += dasar === besar ? hurufHasil : hurufHasil.toLowerCase();

      langkah.push({
        hurufAsli: besar,
        p,
        k,
        hurufKunci: angkaKeHuruf(k),
        jumlah,
        mod,
        hurufHasil,
        barisTabula: dekripsi ? mod : p   // baris yang disorot di tabula recta
      });
    } else if (biarkanNonHuruf) {
      hasil += karakter;                  // spasi, angka, tanda baca ikut apa adanya
    }
  }
  return kunci;
}


/* ---------- 4. MENAMPILKAN HASIL ---------- */

// Fungsi utama: hitung ulang lalu perbarui semua yang tampil
function jalankan() {
  const dekripsi = mode === 'dekripsi';
  const L = teks();
  const kunci = hitungSandi();

  // Jaga agar indeks langkah tidak keluar batas
  langkahAktif = Math.max(0, Math.min(langkahAktif, langkah.length - 1));

  $('res').textContent = hasil || '—';
  $('msg').textContent = !kunci.length ? L.err_kunci : (!langkah.length ? L.err_teks : '');
  $('fm').textContent = dekripsi ? L.rumus_dekripsi : L.rumus_enkripsi;
  $('steps').hidden = !langkah.length;
  if (!langkah.length) return;

  const s = langkah[langkahAktif];

  // Tombol dan keterangan "Huruf 1 dari 12"
  $('sl').textContent = L.huruf_ke.replace('{n}', langkahAktif + 1).replace('{t}', langkah.length);
  $('pv').disabled = langkahAktif === 0;
  $('nx').disabled = langkahAktif === langkah.length - 1;
  $('pv').setAttribute('aria-label', L.sebelumnya);
  $('nx').setAttribute('aria-label', L.berikutnya);

  // Contoh hitungan satu huruf, misal: A(0) + L(11) = 11 → 11 mod 26 = 11 → L
  const operator = dekripsi ? '−' : '+';
  $('exp').textContent =
    `${s.hurufAsli}(${s.p}) ${operator} ${s.hurufKunci}(${s.k}) = ${s.jumlah}` +
    ` → ${s.jumlah} mod 26 = ${s.mod} → ${s.hurufHasil}`;

  $('vt').innerHTML = buatTabelLangkah(L, dekripsi);
  $('vg').innerHTML = buatTabulaRecta(s);
}

// Tabel langkah: tiap baris = satu jenis data, tiap kolom = satu huruf
function buatTabelLangkah(L, dekripsi) {
  // Setiap baris: [label, cara ambil nilai, kelas CSS, (opsional) kapan disorot]
  const baris = [
    [dekripsi ? L.baris_sandi : L.baris_teks, x => x.hurufAsli, 'm'],
    [dekripsi ? L.baris_angka_c : L.baris_angka_p, x => x.p, 'n'],
    [L.baris_kunci, x => x.hurufKunci, 'm'],
    [L.baris_angka_k, x => x.k, 'n'],
    [dekripsi ? L.baris_kurang : L.baris_tambah, x => x.jumlah, 'n', x => x.jumlah < 0 || x.jumlah > 25],
    [L.baris_mod, x => x.mod, 'n'],
    [dekripsi ? L.baris_hasil_p : L.baris_hasil_c, x => x.hurufHasil, 'r']
  ];

  const isiBaris = baris.map(([label, ambil, kelas, sorot]) => {
    const sel = langkah.map((x, j) => {
      const kelasSel = kelas
        + (sorot && sorot(x) ? ' hi' : '')
        + (j === langkahAktif ? ' sel' : '');
      return `<td data-i="${j}" class="${kelasSel}">${ambil(x)}</td>`;
    }).join('');
    return `<tr><th scope="row">${label}</th>${sel}</tr>`;
  }).join('');

  return `<table>${isiBaris}</table>`;
}

// Tabula recta: tabel 26 x 26. Baris = huruf teks, kolom = huruf kunci.
// Titik temu keduanya adalah huruf hasil.
function buatTabulaRecta(s) {
  let html = '<table aria-hidden="true"><tr><td></td>';

  // Baris judul: A sampai Z
  for (let c = 0; c < 26; c++) {
    html += `<th class="${c === s.k ? 'a' : ''}">${angkaKeHuruf(c)}</th>`;
  }
  html += '</tr>';

  // 26 baris isi
  for (let r = 0; r < 26; r++) {
    html += `<tr><th class="${r === s.barisTabula ? 'a' : ''}">${angkaKeHuruf(r)}</th>`;
    for (let c = 0; c < 26; c++) {
      let kelas = '';
      if (r === s.barisTabula && c === s.k) kelas = 'x';                    // titik temu
      else if (r === s.barisTabula || c === s.k) kelas = 'l';               // baris / kolom aktif
      html += `<td class="${kelas}">${angkaKeHuruf((r + c) % 26)}</td>`;
    }
    html += '</tr>';
  }
  return html + '</table>';
}

// Atur tombol mana yang tampak aktif, dan tampilan mana yang terlihat
function perbaruiTombol() {
  $('vt').hidden = tampilan !== 'tabel';
  $('vg').hidden = tampilan !== 'tabula';

  document.querySelectorAll('#views button').forEach(b =>
    b.setAttribute('aria-pressed', b.dataset.v === tampilan));
  document.querySelectorAll('#mode button').forEach(b =>
    b.setAttribute('aria-pressed', b.dataset.m === mode));
  document.querySelectorAll('#lang button').forEach(b =>
    b.setAttribute('aria-pressed', b.dataset.l === bahasa));
}


/* ---------- 5. MENGISI TEKS HALAMAN ---------- */
function terapkanBahasa() {
  const L = teks();
  document.documentElement.lang = bahasa;
  document.title = bahasa === 'id' ? 'Sandi Vigenère' : 'Vigenère Cipher';

  // Isi semua elemen yang punya data-t="..."
  document.querySelectorAll('[data-t]').forEach(el => {
    el.textContent = L[el.dataset.t];
  });

  // Daftar fakta dan garis waktu dibuat dari array di kamus
  $('st').innerHTML = L.fakta_list
    .map(([angka, ket]) => `<div><strong>${angka}</strong><p>${ket}</p></div>`)
    .join('');
  $('tl').innerHTML = L.timeline
    .map(([tahun, judul, isi]) => `<div><strong>${tahun}</strong><h4>${judul}</h4><p>${isi}</p></div>`)
    .join('');

  perbaruiTombol();
  jalankan();
}

// Teks berjalan: 2 grup, masing-masing 6 kali tulisan (digandakan agar gerakannya mulus)
const satuanTicker = '<span>LE CHIFFRE <b>INDÉCHIFFRABLE</b></span>';
const grupTicker = `<div class="track-grup">${satuanTicker.repeat(6)}</div>`;
$('track').innerHTML = grupTicker + grupTicker;


/* ---------- 6. EVENT: KLIK DAN KETIKAN ---------- */

// Ganti bahasa
$('lang').onclick = e => {
  const pilihan = e.target.dataset.l;
  if (!pilihan) return;
  bahasa = pilihan;
  try { localStorage.setItem('vg-lang', pilihan); } catch (err) { /* abaikan */ }
  terapkanBahasa();
};

// Ganti mode enkripsi / dekripsi
$('mode').onclick = e => {
  const pilihan = e.target.dataset.m;
  if (!pilihan) return;
  mode = pilihan;
  langkahAktif = 0;
  perbaruiTombol();
  jalankan();
};

// Ganti tampilan tabel / tabula recta
$('views').onclick = e => {
  const pilihan = e.target.dataset.v;
  if (!pilihan) return;
  tampilan = pilihan;
  perbaruiTombol();
};

// Setiap kali teks, kunci, atau opsi diubah, hitung ulang dari langkah pertama
['txt', 'key', 'opt'].forEach(id => {
  $(id).addEventListener('input', () => {
    langkahAktif = 0;
    jalankan();
  });
});

// Tombol sebelumnya / berikutnya
$('pv').onclick = () => { langkahAktif--; jalankan(); };
$('nx').onclick = () => { langkahAktif++; jalankan(); };

// Klik sebuah huruf di tabel untuk melompat ke langkah itu
$('vt').onclick = e => {
  const sel = e.target.closest('td[data-i]');
  if (sel) {
    langkahAktif = +sel.dataset.i;
    jalankan();
  }
};

// Tombol salin
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(hasil);
  } catch (err) {
    // Cadangan untuk browser yang menolak clipboard: salin lewat textarea sementara
    const sementara = document.createElement('textarea');
    sementara.value = hasil;
    document.body.appendChild(sementara);
    sementara.select();
    try { document.execCommand('copy'); } catch (err2) { /* abaikan */ }
    sementara.remove();
  }
  $('copy').textContent = teks().tombol_tersalin;
  setTimeout(() => { $('copy').textContent = teks().tombol_salin; }, 1400);
};

// Jalankan sekali saat halaman dibuka
terapkanBahasa();


/* ---------- 7. BACKGROUND HUJAN BINER ----------
   Digambar di <canvas id="rain">. Layar dibagi jadi kolom-kolom;
   tiap kolom punya "tetesan" yang jatuh dengan kecepatan dan warna sendiri.
   Jejak memudar karena tiap frame kita timpa dengan warna latar yang transparan. */
(function hujanBiner() {
  const kanvas = $('rain');
  const ctx = kanvas.getContext('2d');

  // Pengaturan (silakan diubah)
  const UKURAN_HURUF = 18;   // ukuran angka dalam piksel
  const JEDA_FRAME = 55;     // milidetik antar frame (makin kecil makin cepat)
  const KEPEKATAN = 0.6;     // 0 sampai 1, terang redupnya angka
  const KEPUDARAN = 0.1;     // makin besar jejak makin cepat hilang

  let lebar, tinggi, jumlahKolom;
  let posisi = [];     // posisi baris tiap kolom (bisa negatif = belum muncul)
  let kecepatan = [];  // kecepatan jatuh tiap kolom
  let warnaKolom = []; // warna tiap kolom
  let paletBiru, warnaLatar;
  let terakhir = 0;

  const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Baca variabel warna dari CSS, jadi ikut tema terang atau gelap
  function ambilCss(nama) {
    return getComputedStyle(document.documentElement).getPropertyValue(nama).trim();
  }
  function ambilWarna() {
    warnaLatar = ambilCss('--bg');
    paletBiru = [ambilCss('--ac'), ambilCss('--b1'), ambilCss('--b3')];
  }
  function bersihkan() {
    ambilWarna();
    ctx.globalAlpha = 1;
    ctx.fillStyle = warnaLatar;
    ctx.fillRect(0, 0, lebar, tinggi);
  }

  const acakWarna = () => paletBiru[Math.floor(Math.random() * paletBiru.length)];
  const acakKecepatan = () => 0.35 + Math.random() * 0.65;

  // Atur ukuran canvas dan siapkan semua kolom
  function aturUkuran() {
    const rasio = Math.min(window.devicePixelRatio || 1, 2);   // tajam di layar retina
    lebar = innerWidth;
    tinggi = innerHeight;
    kanvas.width = lebar * rasio;
    kanvas.height = tinggi * rasio;
    ctx.setTransform(rasio, 0, 0, rasio, 0, 0);

    ambilWarna();
    jumlahKolom = Math.ceil(lebar / UKURAN_HURUF);
    posisi = [];
    kecepatan = [];
    warnaKolom = [];
    for (let i = 0; i < jumlahKolom; i++) {
      posisi[i] = -Math.random() * (tinggi / UKURAN_HURUF) * 1.5;  // mulai di waktu berbeda-beda
      kecepatan[i] = acakKecepatan();
      warnaKolom[i] = acakWarna();
    }
    bersihkan();
  }

  // Menggambar satu frame
  function gambarFrame() {
    // 1. Timpa dengan warna latar tipis, supaya angka lama perlahan memudar
    ctx.globalAlpha = KEPUDARAN;
    ctx.fillStyle = warnaLatar;
    ctx.fillRect(0, 0, lebar, tinggi);

    // 2. Gambar angka baru di ujung tiap tetesan
    ctx.globalAlpha = KEPEKATAN;
    ctx.font = `500 ${UKURAN_HURUF}px "IBM Plex Mono", monospace`;
    ctx.textBaseline = 'top';

    for (let i = 0; i < jumlahKolom; i++) {
      if (posisi[i] >= 0) {
        ctx.fillStyle = warnaKolom[i];
        ctx.fillText(Math.random() < 0.5 ? '0' : '1', i * UKURAN_HURUF, posisi[i] * UKURAN_HURUF);
      }
      posisi[i] += kecepatan[i];

      // Setelah lewat bawah layar, ulang dari atas di waktu acak
      if (posisi[i] * UKURAN_HURUF > tinggi && Math.random() > 0.975) {
        posisi[i] = -Math.random() * 20;
        kecepatan[i] = acakKecepatan();
        warnaKolom[i] = acakWarna();
      }
    }
    ctx.globalAlpha = 1;
  }

  // Pengulangan animasi, dibatasi sesuai JEDA_FRAME
  function ulang(waktu) {
    if (waktu - terakhir > JEDA_FRAME) {
      terakhir = waktu;
      gambarFrame();
    }
    requestAnimationFrame(ulang);
  }

  aturUkuran();

  // Ukuran layar berubah: atur ulang (ditunda sebentar agar tidak berat)
  let tunda;
  addEventListener('resize', () => {
    clearTimeout(tunda);
    tunda = setTimeout(aturUkuran, 150);
  });

  // Tema terang/gelap berubah: ambil warna baru
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    setTimeout(bersihkan, 50);
  });

  if (kurangiGerak) {
    
    for (let k = 0; k < 80; k++) gambarFrame();
  } else {
    requestAnimationFrame(ulang);
  }
})();
