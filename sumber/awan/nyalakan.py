#!/usr/bin/env python3
"""Menyalakan simpanan awan: python3 nyalakan.py <folder sumber> <repo> <kunci web> <nama proyek> <client ID>
Mengisi AWK, menambah kabar di game, memperbarui kebijakan privasi, dan membuat halaman hapus akun."""
import sys, re, pathlib, datetime
S, R, K, P, C = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), *sys.argv[3:6]
assert re.fullmatch(r'AIza[\w-]{35}', K) and re.fullmatch(r'[a-z0-9-]{6,30}', P) and C.endswith('.apps.googleusercontent.com')
def ganti(f, *L):
    s = f.read_text(encoding='utf-8')
    for a, b in L:
        assert s.count(a) == 1, (f.name, a[:70], s.count(a)); s = s.replace(a, b)
    f.write_text(s, encoding='utf-8')
ganti(S / 'web-src/14-awan.js', ("AWK={k:'',p:'',c:''}", f"AWK={{k:'{K}',p:'{P}',c:'{C}'}}"))
ganti(S / 'src/5c-misi.js', ('const BARU_V=29;', 'const BARU_V=30;'), ("`<ul class=\"rzk\">${[[29,", "`<ul class=\"rzk\">${[[30,'ui:aku','<b>Simpananmu bisa diamankan.</b> Masuk dengan Google lewat Pengaturan, jadi kemajuannya tetap ada walau ganti HP atau gamenya terhapus. Nggak wajib.'],[29,"))
B = 'Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember'.split(); t = datetime.date.today()
p = R / 'privasi.html'; s = p.read_text(encoding='utf-8'); s, n = re.subn(r'Berlaku sejak [^<]+', f'Berlaku sejak {t.day} {B[t.month - 1]} {t.year}', s, count=1); assert n; p.write_text(s, encoding='utf-8')
ganti(p,
 ('game ini tidak punya akun, tidak memasang iklan pihak ketiga, dan tidak melacakmu. Kemajuan mainmu disimpan di perangkatmu sendiri.', 'kemajuan mainmu disimpan di perangkatmu sendiri. Kalau kamu memilih masuk dengan Google, salinannya juga disimpan di internet supaya tidak hilang. Game ini tidak memasang iklan pihak ketiga dan tidak melacakmu.'),
 ('Semuanya ada di penyimpanan browser di perangkatmu dan tidak dikirim ke kami.', 'Semuanya ada di penyimpanan browser di perangkatmu dan tidak dikirim ke kami, kecuali kamu masuk dengan Google seperti dijelaskan di bawah.'),
 ('<h2>Data yang tidak kami minta</h2>\n<p>Kami tidak meminta nama asli, email, nomor telepon', '''<h2>Kalau kamu masuk dengan Google</h2>
<p>Masuk dengan Google itu pilihan, dan game tetap bisa dimainkan tanpa itu. Kalau kamu masuk, kami menyimpan:</p>
<ul><li>alamat email dan nomor pengenal akun Google-mu, untuk mengenali akunmu;</li><li>salinan kemajuan game: nama dan tampilan piaraan, rumah, koin, level, dan isi simpanan lainnya.</li></ul>
<p>Datanya dipakai hanya untuk mengembalikan permainanmu, misalnya sesudah ganti HP. Kami tidak menjualnya, tidak memakainya untuk iklan, dan tidak melihat kata sandimu. Datanya disimpan di Firebase, layanan milik Google, dan dikirim lewat sambungan terenkripsi. Cara Google mengelola data dijelaskan di <a href="https://firebase.google.com/support/privacy">halaman privasi Firebase</a>.</p>
<p>Datanya kami simpan selama akunmu ada. Kamu bisa menghapusnya kapan saja, caranya ada di <a href="hapus-akun.html">halaman hapus akun</a>.</p>
<h2>Data yang tidak kami minta</h2>
<p>Kami tidak meminta nama asli, nomor telepon'''),
 ('<h2>Menghapus data</h2>\n<ul>', '<h2>Menghapus data</h2>\n<ul><li><b>Akun dan simpanan di internet:</b> di dalam game, buka Pengaturan, Akun Google, lalu Hapus akun. Cara lainnya ada di <a href="hapus-akun.html">halaman hapus akun</a>.</li>'),
 ('the game has no accounts, no third-party ads, and no tracking. Your progress is stored on your own device.', 'your progress is stored on your own device. If you choose to sign in with Google, a copy is also kept online so you do not lose it. The game has no third-party ads and no tracking.'),
 ('All of it stays in browser storage on your device and is not sent to us.', 'All of it stays in browser storage on your device and is not sent to us, unless you sign in with Google as described below.'),
 ('<h2>Data we do not ask for</h2>\n<p>We do not ask for your real name, email, phone number', '''<h2>If you sign in with Google</h2>
<p>Signing in with Google is optional, and the game works without it. If you sign in, we store:</p>
<ul><li>your email address and Google account identifier, to recognize your account;</li><li>a copy of your game progress: your pet's name and appearance, house, coins, level, and the rest of the save.</li></ul>
<p>We use this only to restore your game, for example after you change phones. We do not sell it, use it for ads, or see your password. It is stored in Firebase, a Google service, and sent over an encrypted connection. See <a href="https://firebase.google.com/support/privacy">Firebase's privacy page</a> for how Google handles data.</p>
<p>We keep this data for as long as your account exists. You can delete it at any time, as explained on the <a href="hapus-akun.html#en">account deletion page</a>.</p>
<h2>Data we do not ask for</h2>
<p>We do not ask for your real name, phone number'''),
 ('<h2>Deleting your data</h2>\n<ul>', '<h2>Deleting your data</h2>\n<ul><li><b>Your account and online save:</b> in the game, open Settings, Google account, then Delete. Other ways are on the <a href="hapus-akun.html#en">account deletion page</a>.</li>'))
s = p.read_text(encoding='utf-8'); kepala = s[:s.index('<body>')]
kepala = re.sub(r'<title>.*?</title>', '<title>Hapus akun Kampung Buntel</title>', kepala)
kepala = re.sub(r'(<meta name="description" content=")[^"]*', r'\1Cara menghapus akun dan simpanan Kampung Buntel.', kepala)
kepala = re.sub(r'<link rel="canonical"[^>]*>\n?', '', kepala)
(R / 'hapus-akun.html').write_text(kepala + '''<body><main>
<header><img src="ikon/ikon-192.png" alt=""><div><h1>Hapus Akun Kampung Buntel</h1><p>Game buatan Stik Dua Studio</p></div></header>
<nav aria-label="Bahasa"><a href="#id">Bahasa Indonesia</a><a href="#en" lang="en" hreflang="en">English</a><a href="privasi.html">Kebijakan privasi</a></nav>
<article id="id">
<h2>Lewat game, langsung terhapus</h2>
<ol><li>Buka Kampung Buntel di aplikasi, atau lewat <a href="./">versi web</a> kalau aplikasinya sudah dihapus.</li><li>Buka Pengaturan, lalu Akun Google. Masuk dulu kalau belum.</li><li>Tekan Hapus akun, lalu pastikan sekali lagi.</li></ol>
<h2>Lewat email</h2>
<p>Kirim email ke <a href="mailto:stikduastudio@gmail.com?subject=Hapus%20akun%20Kampung%20Buntel">stikduastudio@gmail.com</a> dari alamat yang kamu pakai untuk masuk, dengan judul “Hapus akun Kampung Buntel”. Kami menghapusnya paling lama 30 hari.</p>
<h2>Yang dihapus</h2>
<p>Alamat email, nomor pengenal akun, dan semua salinan kemajuan game di internet, termasuk simpanan lama. Tidak ada yang kami simpan sesudahnya. Kemajuan di perangkatmu tetap ada sampai kamu menghapus game atau data situsnya.</p>
</article>
<article id="en" lang="en">
<h2>In the game, deleted right away</h2>
<ol><li>Open Kampung Buntel in the app, or in the <a href="./">web version</a> if you have removed the app.</li><li>Open Settings, then Google account. Sign in first if needed.</li><li>Tap Delete, then confirm.</li></ol>
<h2>By email</h2>
<p>Email <a href="mailto:stikduastudio@gmail.com?subject=Delete%20Kampung%20Buntel%20account">stikduastudio@gmail.com</a> from the address you sign in with, with the subject “Delete Kampung Buntel account”. We delete it within 30 days.</p>
<h2>What is deleted</h2>
<p>Your email address, account identifier, and every online copy of your game progress, including earlier saves. We keep nothing afterwards. Progress on your own device stays until you remove the game or its site data.</p>
</article>
</main></body></html>
''', encoding='utf-8')
print('Simpanan awan dinyalakan untuk proyek', P)
