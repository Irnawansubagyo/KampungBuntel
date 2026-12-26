# Kampung Buntel

Game piara hewan di browser. Bikin Buntel sendiri, rawat, hias rumahnya, berkebun, mancing, lalu ikut lomba makan kerupuk dan balap karung.

**Main di sini:** https://irnawansubagyo.github.io/KampungBuntel/

Main bareng sampai 4 orang: tekan **Bareng**, bikin kamar, lalu bagikan kodenya.

## Isi folder

| Folder | Isinya |
|---|---|
| `index.html`, `sw.js` | Game yang sudah dirakit. Jangan diedit langsung. |
| `sumber/` | Potongan kode aslinya. Setelah mengedit, jalankan `python sumber/rakit.py`. |
| `bareng/` | Penghubung pemain. Sekarang memakai server MQTT umum yang gratis; daftarnya ada di `sumber/web-src/sambung.js`. Isi pesan dienkripsi dengan kode kamar. |
| `font/` | Mochiy Pop One dan M PLUS Rounded 1c (SIL Open Font License) |
| `ikon/` | Ikon aplikasi dan gambar sampul |
