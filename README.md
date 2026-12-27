# Kampung Buntel

Game piara dan hias rumah berlatar kampung, dimainkan langsung di browser:
**https://irnawansubagyo.github.io/KampungBuntel/**

- **Ceritanya:** malam hujan, kamu nemu makhluk dekil dan kelaparan di kardus bekas mi. Kamu bawa pulang ke gubukmu. Makin dirawat, sifatnya berubah: Lemes, Numpang, Betah, Ngelunjak, sampai Bos rumah.
- **Kebutuhan:** perut, energi, bersih, senang, dan sosial. Dia bisa tidur, minta ini itu (titah), dan bergerak iseng sendiri kalau didiamkan.
- **Cerita warga:** Bu RT, Pak Kumis, Mbak Sri, dan Dek Ucup punya rangkaian cerita sendiri-sendiri soal ulahnya dulu. Bebas mulai dari siapa; warga yang punya cerita ada tanda serunya. Kalau keempatnya sudah maafin, kardusnya boleh dibuka. Sesudah tamat, tiap warga punya titipan baru setiap hari.
- **Teman:** sembilan cara bergaul, dan tiap warga beda selera. Ketuk kartu teman di buku untuk lihat sifat, kesukaan, hadiah pertemanan, dan ulang tahunnya.
- **Misi lain:** harian (ganti tengah malam), mingguan (ganti Senin), bulanan, dan musiman (4 musim setahun). Semua misi tersimpan di buku catatan dan tidak tampil di layar, kecuali dipin. Hadiahnya nunggu di sana sampai ditekan **Ambil** atau **Ambil semua**; yang lupa diambil tidak hangus.
- **Kalender:** tekan jam di atas. Isinya hari besar, acara kampung tiap bulan, ulang tahun warga, dan stempel hadir.
- **Waktu:** siang dan malam berjalan di dunia game, sehari kira-kira 12 menit. Di Pilihan bisa diganti jadi ikut jam asli. Tanggal, musim, dan pergantian misi tetap ikut kalender asli, jadi sama untuk semua pemain.
- **Main bareng:** sampai 6 orang sekaligus. Tekan **Bareng**, bikin kamar, lalu bagikan kodenya.
- **Circle:** grup tetap yang punya rumah bareng. Dibangun patungan dan dihias bersama.
- **Rumah:** mulai dari gubuk kosong yang bocor, lalu pilih sendiri: rumah petak, rumah keluarga, tujuh rumah adat (Honai, Kebaya, Betang, Joglo, Bali, Tongkonan, Gadang), atau rumah sultan. Tiap rumah punya dinding, lantai, dan perabot khasnya.
- **Uang:** tunai di kantong, saldo di Koperasi Kampung. Bisa nabung, gadai barang, pinjam uang dengan jaminan rumah, dan jual rumah. Kalau rumah satu-satunya dijual, pindahnya ke kolong jembatan.
- **Sekolah:** SD, SMP, SMA, lalu kuliah, harus urut. Masuk SD cuma bisa pakai beasiswa: menang lomba 3 kali. Jenjang berikutnya pakai beasiswa lagi (lebih banyak menang) atau bayar. Ada lima pelajaran yang dimainkan: berhitung, mengeja, angklung, Nusantara, dan tebak bayangan. Kumpulkan bintang, ikut ujian, dapat ijazah.
- **Kerja jalanan:** ngamen, jual tisu, dan sol sepatu, tanpa ijazah. Izin dulu ke Babeh Jali yang punya lapak; hasilnya dibagi dua. Mangkal diam-diam boleh dicoba, tapi Babeh suka patroli.
- **Kerja pakai ijazah:** kasir (SD), tukang goreng (SMP), kurir (SMA), staf koperasi (kuliah). Upah penuh tiga kali sehari, sesudahnya 40%. Pangkat naik dari Magang sampai Andalan.
- **Peta:** semua tempat di kampung bisa dituju dari tombol Peta.
- **Koleksi:** 49 ikan, serangga, dan barang temuan; yang langka muncul di jam, cuaca, atau musim tertentu.
- **Petunjuk misi:** satu iklan 5 detik di tombol lampu membuka semua petunjuk selama satu jam. Iklannya bohongan; kalau punya akun iklan sungguhan, isi `window.IKLAN_ASLI` (lihat `sumber/src/5e-iklan.js`).
- **Voice chat:** nyalakan mik waktu lagi main bareng.

## Rencana berikutnya

- Tahap polish.
- Papan juara bola antar pemain online. Sekarang baru papan juara kampung; versi online dikerjakan di tahap polish.

## Isi folder

| Folder / berkas | Isinya |
|---|---|
| `index.html`, `sw.js` | Hasil rakitan. Jangan diedit langsung. |
| `sumber/src/` | Isi game: gambar, waktu, rumah, emot, kampung, koleksi, iklan, misi, cerita (`5g`), dialog dan tutorial (`5f`), sifat dan tidur (`3c`), gerakan iseng (`4c`), bergaul (`5h`), kalender (`5i`), uang dan koperasi (`5n`), pilihan rumah (`2d`, `5o`), sekolah (`5p`, `6c`), kerja (`5q`, `6d`, `6e`), peta (`5r`), prolog (`5j`), ambil hadiah (`5k`), teman (`5l`), toko dan kartu barang (`5m`), lomba, bola. |
| `sumber/web-src/` | Khusus versi web: pasang di HP, main bareng, circle, voice chat. |
| `sumber/rakit.py` | Merakit ulang `index.html`: `python sumber/rakit.py` |
| `bareng/` | Penghubung pemain. Memakai server MQTT umum yang gratis; daftarnya ada di `sumber/web-src/sambung.js`. Isi pesan dienkripsi dengan kode kamar atau kode circle. |
| `tes-sambungan.html` | Halaman cek apakah jaringan pemain bisa menjangkau servernya. |

## Aturan gambar

Piaraannya imut, kampungnya nyata. Tiga kelompok sengaja digambar dengan bahasa bentuk yang berbeda:

- **Bangunan:** siku dan rata, warnanya kusam, bahannya kelihatan (tembok rembes, bata belum diplester, seng karatan, genteng tambalan). Digambar dengan `rumah`, `toko`, `kusam`, dan `bataE` di `sumber/src/2a-rupa.js`.
- **Tanaman:** tepinya tidak beraturan (`rimbun`), dan tumbuh sesuai tempatnya: pisang di tanah basah, pepaya di samping dapur, pot kaleng cat di dekat pintu.
- **Piaraan:** bulat, warnanya paling jenuh, matanya besar, dan memakai kalung tali rafia dengan sobekan kardus tempat dia ditemukan. Warga lebih sederhana: warna diredam (`warnaW`), mata titik, perbandingan badan beda-beda (`bd`). Ciri tiap jenis ada di `CIRI` dalam `sumber/src/2-gambar.js`.

Aturan lain:

- Cahaya datang dari kiri atas. Tiap benda memakai dua bayangan: `tapak` (garis gelap tepat di bawahnya) dan `jatuhB` atau `jatuhT` (rebah ke kanan bawah). Benda yang bergerak memakai `bayangG`.
- Latar digambar dengan `RATA = 1`, jadi tidak ada tepi mengilap, lalu kejenuhannya dikurangi lewat `REDAM`.
- Benda baru di kampung harus punya alasan ada di situ. Kalau cuma pengisi ruang, jangan ditambahkan.

## Di mana datanya disimpan

Buntel, rumah, dan koin tersimpan di browser tiap pemain. Data circle disalin ke semua anggotanya dan dititipkan (terenkripsi) di server umum, supaya anggota yang sedang tidak main tetap kebagian perubahan. Server umum tidak menjamin titipan itu tersimpan selamanya; yang jadi pegangan adalah salinan di tiap anggota.

## Isi lengkap rumah (untuk nanti di Play Store)

Tombol "Isi lengkap" di halaman tiap rumah masih bertuliskan "Segera di Play Store". Kalau gamenya sudah dibungkus jadi aplikasi dan produknya sudah dibuat di Play Console, isi pengait ini sebelum game dimulai:

```js
window.BELI_ASLI = {
  harga: id => 'Rp15.000',        // tulisan harga untuk rumah id, misalnya 'joglo'
  beli: async id => true          // jalankan pembayaran Google Play, lalu kembalikan true kalau berhasil
};
```

Susunan barangnya ada di `TPL` dalam `sumber/src/5o-properti.js`.
