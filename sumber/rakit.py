"""Rakit ulang index.html dan sw.js dari potongan di folder sumber.
Jalankan dari folder mana saja:  python sumber/rakit.py
Ikon, font, dan pustaka main bareng dipakai apa adanya dari folder utama."""
import re, json, hashlib, subprocess, shutil
from pathlib import Path

SUMBER = Path(__file__).resolve().parent
UTAMA = SUMBER.parent
URUTAN = ['2-gambar.js', '2a-rupa.js', '2k-pohon.js', '2e-plang.js', '2b-musim.js', '2c-gubuk.js', '2d-rumah.js', '2f-perabot.js', '2g-perabot2.js', '2h-dinding.js', '2i-empang.js', '2j-ikan.js', '3-mesin.js', '3a-suara.js', '3c-lagu.js', '3b-waktu.js', '3d-hari.js', '4-rumah.js',
          '4b-emot.js', '4d-kebun.js', '4f-lahan.js', '5-kampung.js', '5d-ikan.js', '5d-koleksi.js', '5e-iklan.js',
          '5b-petunjuk.js', '5c-misi.js', '5g-cerita.js', '5f-dialog.js',
          '3c-sifat.js', '3e-butuh.js', '4c-iseng.js', '5h-sosial.js', '5i-kalender.js', '5j-temu.js', '5k-klaim.js', '5l-teman.js', '5m-toko.js', '5n-uang.js', '5o-properti.js', '5w-impian.js',
          '5p-sekolah.js', '5q-kerja.js', '5r-peta.js', '5s-ahli.js', '5t-masak.js', '5u-gotong.js', '5v-rapor.js', '5w-joran.js', '5x-sehat.js', '5y-struk.js', '5z-dapur.js', '5l-lemari.js', '6-lomba.js', '6a-pancing.js', '6b-bola.js', '6c-kelas.js', '6c-bank.js', '6d-jalanan.js', '6e-kantor.js', '6f-karir.js', '6g-babeh.js', '6h-mesin2.js', '6i-mesin3.js', '6j-gelang.js', '6k-hobi.js', '6l-hobi2.js', '6m-serangga.js', '6n-temuan.js', '6o-gali.js', '6p-luas.js', '6q-peta.js', '6q-dunia.js', '6r-latar.js','6s-poles.js', '6t-obrolan.js', '6u-rasa.js','6v-kisah.js', '6w-ikon.js', '6x-gaya.js']

lama = (UTAMA / 'index.html').read_text(encoding='utf-8')
hal = (SUMBER / 'src/1-page.html').read_text(encoding='utf-8')
# bagian <head> khusus versi web (judul, ikon, font lokal) diambil dari index.html yang sudah ada
kepala = re.sub(r"<script>try\{if\(localStorage.*?</script>\n", '', re.sub(r'<script>\n\(function\(\)\{\n  if\(window\.top.*?</script>\n', '', lama[:lama.index('<style>')], flags=re.S) + lama[lama.index('<style>'):lama.index('</style>') + len('</style>\n')])
hal = hal[hal.index('<style>', hal.index('<meta name="viewport"')):]
for sisi, env in (('sat', 'top'), ('sab', 'bottom'), ('sal', 'left'), ('sar', 'right')):
    hal = hal.replace(f'--{sisi}:0px;', f'--{sisi}:env(safe-area-inset-{env},0px);', 1)
def rakit_skrip(apk):
    baca = lambda *a: [a[-1].split('/')[-1], (SUMBER.joinpath(*a)).read_text(encoding='utf-8')]
    web = ('8-web.js', '12-ringkas.js', '13-apk.js', '14-awan.js') if apk else ('8-web.js', '9-bareng.js', '10-circle.js', '12-ringkas.js', '14-awan.js')
    s = [['', 'window.APK=1' if apk else 'window.WEB_BARENG=1']] + [baca('src', f) for f in URUTAN] + [baca('web-src', f) for f in web]
    return s + [baca('src/7a-coba.js'), baca('src/7-mulai.js')]  # 7-mulai terakhir, karena langsung membaca simpanan

LAYAR = '<script>\n' + '\n'.join(b for b in (SUMBER / 'web-src/0-layar.js').read_text(encoding='utf-8').split('\n') if not b.strip().startswith('//')) + '</script>\n'

def gabung(kepala, badan, skrip):
    i = kepala.index('<style>')  # sesudah judul dan manifest, sebelum gaya dan isi game
    return kepala[:i] + LAYAR + kepala[i:] + badan + ''.join(f'<script>\n{k}\n</script>\n' for _, k in skrip) + '</body></html>\n'

# gelar tersimpan sebagai tulisan, jadi waktu ganti bahasa ikut diganti
GELAR = sorted(set(re.findall(r"gl:'([^']+)'", ''.join(k for _, k in rakit_skrip(False)))) | {'Warga Resmi', 'Sarjana Kardus'})
KAMUS = json.loads((SUMBER / 'bahasa/en.json').read_text(encoding='utf-8'))
glr = lambda d: 'window.GLR=' + json.dumps(d, ensure_ascii=False)
AWAL = "<script>try{if(localStorage.getItem('buntel-bahasa')==='en')location.replace('en/'+location.search+location.hash)}catch(e){}</script>\n"

def halaman(kepala, apk):
    skrip = rakit_skrip(apk)
    skrip[0][1] += ';' + glr({KAMUS[g]: g for g in GELAR})
    i = kepala.index('<title>')
    return gabung(kepala[:i] + AWAL + kepala[i:], hal, skrip)

def halaman_en(kepala, apk):
    """Halaman Inggris: sumbernya sama, tulisannya diganti lewat kamus di sumber/bahasa/en.json."""
    if not shutil.which('node'):
        raise SystemExit('Butuh Node.js untuk membuat versi Inggris.')
    masuk = json.dumps({'html': hal, 'skrip': rakit_skrip(apk)})
    r = subprocess.run(['node', str(SUMBER / 'bahasa/pasang.mjs')], input=masuk.encode(), stdout=subprocess.PIPE)
    if r.returncode:
        raise SystemExit('Versi Inggris gagal dibuat.')
    o = json.loads(r.stdout)
    o['skrip'][0][1] += ";window.BHS='en';try{localStorage.setItem('buntel-bahasa','en')}catch(e){};" + glr({g: KAMUS[g] for g in GELAR})
    k = kepala.replace('<html lang="id">', '<html lang="en">').replace('"../ikon/', '"../../ikon/').replace('"ikon/', '"../ikon/').replace('url(../font/', 'url(../../font/').replace('url(font/', 'url(../font/').replace('href="manifest', 'href="../manifest').replace(
        'Nemu piaraan di kardus, rawat sampai jadi bos di rumah. Hias rumahnya, cari kerja, mancing, dan ikut lomba di kampung.', 'Find a tiny pet in a cardboard box and raise it until it runs your house. Decorate, work, fish, and join village contests.')
    n = len(json.loads((SUMBER / 'bahasa/hasil/kurang.json').read_text(encoding='utf-8')))
    if n:
        print(f'Inggris: {n} tulisan belum diterjemahkan:',(SUMBER/'bahasa/hasil/kurang.json').read_text('utf-8'))
    return gabung(k, o['html'], o['skrip'])

def tulis_sw(tujuan, awalan, html, isi):
    sw = (SUMBER / 'web-src/sw.js').read_text(encoding='utf-8').replace('buntel-', awalan)
    if awalan != 'buntel-':  # aplikasi: langsung buka dari simpanan, versi baru menyusul di pembukaan berikutnya
        i = sw.index("if(r.mode==='navigate')"); j = sw.index('return}', i) + 7
        sw = sw[:i] + "if(r.mode==='navigate'){const n=diEN(new URL(r.url).pathname);e.respondWith(caches.match(n?EN:'index.html').then(a=>a||fetch(r).catch(e=>{if(n)return pulang();throw e})));return}" + sw[j:]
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
ing = halaman_en(kepala, False).replace('__KAMAR__', '.' + alamat)
(UTAMA / 'en').mkdir(exist_ok=True)
(UTAMA / 'en/index.html').write_text(ing, encoding='utf-8', newline='\n')
print('Selesai, versi', tulis_sw(UTAMA / 'sw.js', 'buntel-', html + ing, ['./', 'index.html', 'manifest.webmanifest', alamat[2:]] + berkas))

# 2) versi aplikasi untuk Play Store, di folder app/: tanpa main bareng dan mikrofon
APP = UTAMA / 'app'
APP.mkdir(exist_ok=True)
kepala_app = kepala.replace('ikon/', '../ikon/').replace('KampungBuntel/../ikon/', 'KampungBuntel/ikon/').replace('url(font/', 'url(../font/').replace(
    '<link rel="manifest"', '<link rel="canonical" href="https://irnawansubagyo.github.io/KampungBuntel/"><link rel="manifest"', 1)
html = halaman(kepala_app, True)
assert '__KAMAR__' not in html
(APP / 'index.html').write_text(html, encoding='utf-8', newline='\n')
ing = halaman_en(kepala_app, True)
(APP / 'en').mkdir(exist_ok=True)
(APP / 'en/index.html').write_text(ing, encoding='utf-8', newline='\n')
print('Versi aplikasi', tulis_sw(APP / 'sw.js', 'buntelapp-', html + ing, ['./', 'index.html', 'manifest.webmanifest'] + ['../' + f for f in berkas]))
