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
          '5p-sekolah.js', '5q-kerja.js', '5r-peta.js', '5s-ahli.js', '5t-masak.js', '5u-gotong.js', '5v-rapor.js', '5w-joran.js', '5x-sehat.js', '5y-struk.js', '5z-dapur.js', '5l-lemari.js', '6-lomba.js', '6a-pancing.js', '6b-bola.js', '6c-kelas.js', '6c-bank.js', '6d-jalanan.js', '6e-kantor.js', '6f-karir.js', '6g-babeh.js', '6h-mesin2.js', '6i-mesin3.js', '6j-gelang.js', '6k-hobi.js', '6l-hobi2.js', '6m-serangga.js', '6n-temuan.js', '6o-gali.js', '6p-luas.js', '6q-dunia.js', '6r-latar.js','6s-poles.js', '6t-obrolan.js']

lama = (UTAMA / 'index.html').read_text(encoding='utf-8')
hal = (SUMBER / 'src/1-page.html').read_text(encoding='utf-8')
# bagian <head> khusus versi web (judul, ikon, font lokal) diambil dari index.html yang sudah ada
kepala = lama[:lama.index('</style>') + len('</style>\n')]
hal = hal[hal.index('<style>', hal.index('<meta name="viewport"')):]
for sisi, env in (('sat', 'top'), ('sab', 'bottom'), ('sal', 'left'), ('sar', 'right')):
    hal = hal.replace(f'--{sisi}:0px;', f'--{sisi}:env(safe-area-inset-{env},0px);', 1)
def rakit_skrip(apk):
    baca = lambda *a: (SUMBER.joinpath(*a)).read_text(encoding='utf-8')
    web = ('8-web.js', '12-ringkas.js', '13-apk.js') if apk else ('8-web.js', '9-bareng.js', '10-circle.js', '11-suara.js', '12-ringkas.js')
    s = ['window.APK=1' if apk else 'window.WEB_BARENG=1'] + [baca('src', f) for f in URUTAN] + [baca('web-src', f) for f in web]
    return s + [baca('src/7a-coba.js'), baca('src/7-mulai.js')]  # 7-mulai terakhir, karena langsung membaca simpanan

def halaman(kepala, apk):
    return kepala + hal + ''.join(f'<script>\n{s}\n</script>\n' for s in rakit_skrip(apk)) + '</body></html>\n'

def tulis_sw(tujuan, awalan, html, isi):
    sw = (SUMBER / 'web-src/sw.js').read_text(encoding='utf-8').replace('buntel-', awalan)
    if awalan != 'buntel-':  # aplikasi: langsung buka dari simpanan, versi baru menyusul di pembukaan berikutnya
        i = sw.index("if(r.mode==='navigate')"); j = sw.index('return}', i) + 7
        sw = sw[:i] + "if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(a=>a||fetch(r)));return}" + sw[j:]
    versi = hashlib.sha1((html + sw + ''.join(isi)).encode()).hexdigest()[:8]
    tujuan.write_text(sw.replace('__VERSI__', versi).replace('__ISI__', json.dumps(isi)), encoding='utf-8', newline='\n')
    return versi

berkas = sorted(f'{d}/{f.name}' for d in ('font', 'ikon') for f in (UTAMA / d).iterdir()
                if f.name not in ('LISENSI.txt', 'kampung-buntel.jpg'))

# 1) versi web, lengkap dengan main bareng
kamar = (SUMBER / 'web-src/sambung.js').read_bytes()
(UTAMA / 'bareng').mkdir(exist_ok=True)
(UTAMA / 'bareng/kamar.js').write_bytes(kamar)
alamat = './bareng/kamar.js?v=' + hashlib.sha1(kamar).hexdigest()[:8]
html = halaman(kepala, False).replace('__KAMAR__', alamat)
(UTAMA / 'index.html').write_text(html, encoding='utf-8', newline='\n')
print('Selesai, versi', tulis_sw(UTAMA / 'sw.js', 'buntel-', html, ['./', 'index.html', 'manifest.webmanifest', alamat[2:]] + berkas))

# 2) versi aplikasi untuk Play Store, di folder app/: tanpa main bareng dan mikrofon
APP = UTAMA / 'app'
APP.mkdir(exist_ok=True)
kepala_app = kepala.replace('ikon/', '../ikon/').replace('KampungBuntel/../ikon/', 'KampungBuntel/ikon/').replace('url(font/', 'url(../font/').replace(
    '<link rel="manifest"', '<link rel="canonical" href="https://irnawansubagyo.github.io/KampungBuntel/"><link rel="manifest"', 1)
html = halaman(kepala_app, True)
assert '__KAMAR__' not in html
(APP / 'index.html').write_text(html, encoding='utf-8', newline='\n')
print('Versi aplikasi', tulis_sw(APP / 'sw.js', 'buntelapp-', html, ['./', 'index.html', 'manifest.webmanifest'] + ['../' + f for f in berkas]))
