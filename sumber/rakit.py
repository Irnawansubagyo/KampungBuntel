"""Rakit ulang index.html dan sw.js dari potongan di folder sumber.
Jalankan dari folder mana saja:  python sumber/rakit.py
Ikon, font, dan pustaka main bareng dipakai apa adanya dari folder utama."""
import re, json, hashlib
from pathlib import Path

SUMBER = Path(__file__).resolve().parent
UTAMA = SUMBER.parent
URUTAN = ['2-gambar.js', '2a-rupa.js', '2k-pohon.js', '2e-plang.js', '2b-musim.js', '2c-gubuk.js', '2d-rumah.js', '2f-perabot.js', '2g-perabot2.js', '2h-dinding.js', '2i-empang.js', '2j-ikan.js', '3-mesin.js', '3a-suara.js', '3b-waktu.js', '3d-hari.js', '4-rumah.js',
          '4b-emot.js', '4d-kebun.js', '4f-lahan.js', '5-kampung.js', '5d-ikan.js', '5d-koleksi.js', '5e-iklan.js',
          '5b-petunjuk.js', '5c-misi.js', '5g-cerita.js', '5f-dialog.js',
          '3c-sifat.js', '3e-butuh.js', '4c-iseng.js', '5h-sosial.js', '5i-kalender.js', '5j-temu.js', '5k-klaim.js', '5l-teman.js', '5m-toko.js', '5n-uang.js', '5o-properti.js', '5w-impian.js',
          '5p-sekolah.js', '5q-kerja.js', '5r-peta.js', '5s-ahli.js', '5t-masak.js', '5u-gotong.js', '5v-rapor.js', '5w-joran.js', '5x-sehat.js', '5y-struk.js', '5z-dapur.js', '5l-lemari.js', '6-lomba.js', '6a-pancing.js', '6b-bola.js', '6c-kelas.js', '6c-bank.js', '6d-jalanan.js', '6e-kantor.js', '6f-karir.js', '6g-babeh.js', '6h-mesin2.js', '6i-mesin3.js', '6j-gelang.js', '6k-hobi.js', '6l-hobi2.js', '6m-serangga.js', '6n-temuan.js', '6o-gali.js', '6p-luas.js', '6q-dunia.js', '6r-latar.js','6s-poles.js']

lama = (UTAMA / 'index.html').read_text(encoding='utf-8')
hal = (SUMBER / 'src/1-page.html').read_text(encoding='utf-8')
# bagian <head> khusus versi web (judul, ikon, font lokal) diambil dari index.html yang sudah ada
kepala = lama[:lama.index('</style>') + len('</style>\n')]
hal = hal[hal.index('<style>', hal.index('<meta name="viewport"')):]
for sisi, env in (('sat', 'top'), ('sab', 'bottom'), ('sal', 'left'), ('sar', 'right')):
    hal = hal.replace(f'--{sisi}:0px;', f'--{sisi}:env(safe-area-inset-{env},0px);', 1)
skrip = ['window.WEB_BARENG=1'] + [(SUMBER / 'src' / f).read_text(encoding='utf-8') for f in URUTAN]
skrip += [(SUMBER / 'web-src' / f).read_text(encoding='utf-8') for f in ('8-web.js', '9-bareng.js', '10-circle.js', '11-suara.js', '12-ringkas.js')]
skrip += [(SUMBER / 'src/7a-coba.js').read_text(encoding='utf-8')]
skrip += [(SUMBER / 'src/7-mulai.js').read_text(encoding='utf-8')]  # terakhir, karena langsung membaca simpanan
kamar = (SUMBER / 'web-src/sambung.js').read_bytes()
(UTAMA / 'bareng').mkdir(exist_ok=True)
(UTAMA / 'bareng/kamar.js').write_bytes(kamar)
alamat = './bareng/kamar.js?v=' + hashlib.sha1(kamar).hexdigest()[:8]
html = kepala + hal + ''.join(f'<script>\n{s}\n</script>\n' for s in skrip).replace('__KAMAR__', alamat) + '</body></html>\n'
(UTAMA / 'index.html').write_text(html, encoding='utf-8', newline='\n')

isi = ['./', 'index.html', 'manifest.webmanifest', alamat[2:]] + sorted(
    f'{d}/{f.name}' for d in ('font', 'ikon') for f in (UTAMA / d).iterdir()
    if f.name not in ('LISENSI.txt', 'kampung-buntel.jpg'))
sw = (SUMBER / 'web-src/sw.js').read_text(encoding='utf-8')
versi = hashlib.sha1((html + sw + ''.join(isi)).encode()).hexdigest()[:8]
(UTAMA / 'sw.js').write_text(sw.replace('__VERSI__', versi).replace('__ISI__', json.dumps(isi)), encoding='utf-8', newline='\n')
print('Selesai, versi', versi)
