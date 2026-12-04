# edumotion-web

Proyek Remotion untuk akun animasi 2D edukasi di Instagram dan TikTok (video pendek 30–120 detik, vertikal).
Pemilik: Ganjar (Coderium). Konsep utama: **video narator** (satu suara narator menjelaskan) dengan **pendekatan storytelling** (lihat "Metodologi cerita"). Arah visual: **tiga gaya** (Dark Chalk, kertas berpetak, paper-cut 3D), **dipilih Ganjar per video, tanpa bawaan** sejak 4 Des 2026 (lihat "Tiga gaya visual"). **Tidak ada karakter bawaan** (lihat "Format video"). Tako dan 18 karakter cast tetap ada di kode; Tako tidak tampil lagi di video. Proyek masih lokal.

Ringkasan untuk agent lain (Codex, Pi, Antigravity, dll.): [AGENTS.md](AGENTS.md). Skill proyek ada di `.agents/skills/`; `.claude/skills/` hanya symlink ke sana.

## Stack dan perintah
Remotion 4 (rspack), React 19, TypeScript, ElevenLabs untuk voice over. Tema Dark Chalk juga memakai `roughjs` (goresan sketsa), `@remotion/layout-utils` (ukur dan muat teks), dan `@remotion/paths`.
- `npm run dev`: Remotion Studio
- `npm run lint`: `eslint src && tsc && check-videos && lint-props` (jalankan sebelum menyatakan selesai)
- `npm run cast:export`: ekspor paket cast (SVG master, parts, manifest) ke `design-references/tako_cast/`
- `npm run build`: bundle
- `npm run foto:ambil -- <Nama> (<url> | --cari "kata" [--pilih n]) [--nama x]`: ambil foto dari internet ke `public/<Nama>/` (webp ≤1200 px), catat sumber di `script.md`, cetak potongan `<FotoPin>`. Bawaan hanya sumber berlisensi bebas (Wikimedia Commons, Unsplash, Pexels, Pixabay, NASA); url lain butuh `--paham-risiko`. `check-videos` memperingatkan foto yang tidak tercatat di "Sumber foto".

## Format video (format baru, berlaku sejak 13 Nov 2026)
- Kanvas **1080×1920 (9:16), 30 fps**. Durasi 30–120 detik; durasi adegan mengikuti audio VO.
- Animasi hanya bergantung pada `useCurrentFrame()`. Tidak ada `setTimeout`, CSS animation, atau `Math.random()` tanpa seed.
- **Struktur: Hook → Penjelasan → Payoff → Cta.** Tidak ada tebakan keliru dan tidak ada Twist. Scaffold dengan `--scenes Hook,Explain1,Explain2,Payoff,Cta` (bawaan `video:new`). Enam video lama masih memakai Setup dan Twist (lihat "Kondisi saat ini"); ubah hanya bila Ganjar memintanya. Kode tetap menerima segmen `setup`/`twist` demi video lama.
- **Hook:** satu pertanyaan 5W1H (kenapa, bagaimana, apa, siapa, kapan, di mana), paling banyak 6 kata, muncul di 3 detik pertama. **Teks hook di layar = narasi = caption** (kata yang sama persis). Pada video bercerita, Hook tetap di depan, sebelum kerangka cerita mulai ("Dahulu…", "Bayangkan…").
- **Penjelasan** langsung menjawab pertanyaan Hook. Payoff dan Cta dianggap tetap sampai Ganjar menyatakan lain.
- **Satu ide per video.** Kerangka cerita dipilih per topik: lihat "Metodologi cerita" dan skill `edumotion-naskah`.
- **Narator:** satu narator (`who: "narator"`), **suara Aldo**, **di luar layar**. Narator tidak pernah tampil sebagai tokoh.
- **Karakter di layar bukan bawaan:** video dibuat tanpa tokoh kecuali Ganjar memintanya per video (rencana video TeslaEdison memintanya). Tokoh yang diminta hanya bereaksi atau berakting, tidak berbicara; Hook, Payoff, dan Cta tanpa tokoh berupa gambar atau objek beranimasi.
- **Gaya visual dipilih Ganjar per video** lewat `--tema` (`video:new` menolak berjalan tanpa itu). Tidak ada gaya bawaan; bila Ganjar belum menyebut gaya, **tanyakan, jangan berasumsi**. Lihat "Tiga gaya visual".
- **Bahasa:** Indonesia yang mudah dipahami. Kalimat sekitar 12 kata, satu gagasan per kalimat, kata sehari-hari, menyapa penonton "kamu". Istilah ilmiah hanya bila perlu dan langsung dijelaskan ("mitokondria, yaitu pabrik energi kecil di dalam sel"). Hindari kata serapan yang berat ("dihamburkan" → "disebarkan"). Fokus pada penjelasan, bukan lelucon.
- **Scene `Kunci`** (frame layar penuh untuk poin terpenting) paling banyak 2 per video; aturan lengkapnya di "Visual penjelas".
- Lima faktor tonton yang dijaga: rasa penasaran (curiosity gap), keterhubungan (relatable), kejutan visual, alur cerita bergerak, payoff yang memuaskan.
- Caption tersinkron dengan VO, maksimal 2 baris. Teks penting di dalam safe zone: atas 220, bawah 480, kiri 64, kanan 160 px.
- **Format stickman (diputuskan Ganjar 12 Nov 2026; berlaku hanya untuk gaya kertas berpetak):**
  - **Latar kertas berpetak (KISS):** semua scene memakai `<EduBackdrop topic={META.topic} />` (bawaan `kertas`: putih hangat, petak tipis tinta topik, tanpa dekor dan tanpa gerak). Konteks ditunjukkan lewat objek dan label, bukan latar.
  - **Pembawa (hanya bila diminta):** `<Pembawa topic={META.topic} />` dari `src/characters/ganjar` (stickman Ganjar berambut tiga garis; hoodie, celana pendek, dan tali hoodie memakai warna topik video). `TakoCharacter` ditolak lint di video.
  - **Akting satu badan penuh** (dipinjam dari panduan B1 stickman-video-director, gagasan saja): tiap momen pembawa punya `ekspresi` dan `gestur` yang sesuai makna kalimat (kaget + menyerah, mikir + tangan di dagu, senang + tunjuk ke jawaban, tertawa + sorak). Ekspresi dibuat jelas dan bervariasi; jangan satu wajah sepanjang video.
  - **Teks besar dan pendek di dalam adegan** (Judul pola, paling banyak 6 kata) jadi fokus; caption lebih tenang di bawah.
  - **Gambar terus maju:** gambar utama berganti atau bertambah paling lambat tiap sekitar 2,5 detik, dengan jeda tenang setelah aksi.
- **SFX hemat:** paling banyak satu cue per scene dan empat per video, pengulangan (`times`) paling banyak empat. Pakai hanya di momen penting (Hook, Twist, Payoff). Tanpa `whoosh` di tiap pergantian scene.

## Metodologi cerita (storytelling; disepakati Ganjar, 27–28 Nov 2026)
Dasar: data Instagram 27 Nov 2026 menunjukkan jangkauan berjalan tetapi follow dan interaksi hampir nol, dan penonton hilang di detik 3–6. Isi video cukup; yang lemah adalah **hook dan alasan untuk follow**. Karena itu video dibangun sebagai cerita, bukan daftar fakta. Konsep "kelas, murid, dan PR" **ditahan** oleh Ganjar (28 Nov 2026): jangan dimasukkan ke naskah, bio, atau visual sampai Ganjar membukanya lagi.

**Pilih kerangka menurut jenis topik** (usulkan satu ke Ganjar bersama naskah):
| Kerangka | Cocok untuk | Bentuk |
|---|---|---|
| **ABT** (And, But, Therefore; Randy Olson) | sains dan mitos ("apa benar…?") | Hal yang dipercaya (And) → tapi ternyata (But) → karena itu (Therefore) |
| **Story Spine** (Kenn Adams; dipopulerkan Pixar) | tokoh, sejarah, legenda | Dahulu → Setiap hari → Sampai suatu hari → Karena itu → Karena itu → Akhirnya → Sejak itu |
| **Pengandaian** (orang kedua) | fenomena yang bisa "dialami" penonton | "Bayangkan kamu…" → kejadian → pertanyaan "apa benar?" → jawaban |
| **Legenda vs sains** (dua dunia) | legenda yang punya penjelasan alam | Ceritakan legenda dulu, lalu "Tapi" → penjelasan sains, lalu keduanya disandingkan. Isi sekitar 60% sains dan 40% legenda: akun ini akun fakta sains |

**Aturan umum:**
1. Hook (satu pertanyaan 5W1H, ≤6 kata, 3 detik pertama) mendahului kerangka; cerita dulu, konsep sains menyusul.
2. Penonton ("kamu") atau tokoh menjadi pusat cerita, bukan daftar istilah. Satu tokoh, satu masalah.
3. **Visual heboh, beat 1,5–3 detik (diminta Ganjar, 28 Nov 2026):** gambar utama berganti tiap beat 1,5–3 detik; tiap beat membawa informasi baru. Satu scene yang lebih dari 3 detik dibagi jadi beat di dalam view (kalimat naskah tidak diubah): ganti objek dan judul strip, kamera mendorong dari awal lagi, lampu padam sebentar di awal beat (rasa potongan gambar), dan gerak besar (objek meluncur, getar saat berhenti, bloom). Awal beat dipicu `at("kata")`. Pecah jadi scene terpisah hanya bila Ganjar menyetujui perubahan `scenes.ts`.
4. **Alasan follow di detik 20–25**: satu kalimat pendek yang menjanjikan bagian lanjutan atau seri ("Follow untuk legenda berikutnya"), ditambah tag kecil `@dipapantulis` di sudut. Seri diberi nomor bila memungkinkan.
5. Cta berupa pertanyaan tentang penonton yang mengundang komentar; tulis juga pertanyaan itu di caption dan sematkan satu komentar. Satu format berulang mingguan ("mitos atau fakta") boleh dicoba.
6. Referensi ilmiah singkat ditulis di caption, bukan di narasi.

**Kejujuran dan sumber (wajib):**
- Legenda diawali "konon"; versinya banyak, jadi pilih alur yang bersumber. Detail gelap atau sensitif dibuang, kecuali inti alur yang diminta Ganjar (mis. Sangkuriang jatuh cinta pada ibunya tanpa mengenalinya), yang disebut singkat tanpa gambaran eksplisit.
- Klaim ilmiah yang belum pasti ditulis "diduga" atau "kemungkinan"; jangan dijadikan fakta demi alur cerita.
- **Setiap angka dan klaim bersumber** (tercatat di tabel fakta `script.md`). Bila sumber bertentangan, tulis sebagai perbedaan, bukan memilih salah satu diam-diam (mis. "ada yang bilang sekitar X, ada yang bilang Y").
- Tafsiran seperti "legenda adalah ingatan leluhur" hanya boleh sebagai pertanyaan, bukan pernyataan.
- Klaim dari sumber sekunder (artikel, Wikipedia) dicek ke makalah atau lembaga aslinya sebelum produksi; tandai "belum terverifikasi" bila belum.
- Skenario pengandaian tidak boleh menambah fakta yang tidak ada di sumber (mis. waktu kematian, urutan kejadian).

**Mengukur** (per video, di `README.md` video): retensi di detik 6, komentar, share, save, follower baru. Bandingkan dengan dasar 27 Nov 2026 (lihat "Identitas akun"). Catat apa yang diubah di tiap video (kerangka, gaya visual, alasan follow) supaya hasilnya bisa dibaca; mengubah banyak hal sekaligus membuat sebabnya kabur. **Catatan uji (4 Des 2026):** enam video uji tema air (lihat "Kondisi saat ini") tidak boleh diubah detik awalnya (Hook dan 0–6 detik pertama), supaya retensi detik 6 bisa dibandingkan. TeslaEdison berada di luar uji dan dicatat sebagai **perubahan gabungan** (gaya paper-cut 3D, tokoh, dan cerita sejarah sekaligus). Acuan akun yang tumbuh cepat dengan cerita (mindtrap.id) hanya contoh format; ada bias penyintas dan faktor yang tidak terlihat.

## Visual penjelas (disepakati Ganjar, 12 Nov 2026)
Masalah yang dihindari: gambar jelek, tata letak berantakan, visual tidak nyambung dengan narasi.
- **Brief visual dulu.** Tiap scene di `script.md` punya kolom Pola, Objek utama, Label (paling banyak 3, tiap label paling banyak 3 kata), dan "kata kunci → aksi". Brief disetujui Ganjar bersama naskah, sebelum ada kode.
- **Pola penjelas wajib untuk scene Setup dan Explain** (`src/explainers/pola`): `Bandingkan` (A vs B, baris atau kolom), `Langkah` (2–4 butir bernomor), `SebabAkibat`, `Sorot` (satu objek besar + paling banyak 3 penanda), `AngkaBesar`, dan `Koreksi` untuk Twist. Satu pola per fase (`Fase`), paling banyak dua fase per scene. Pola sudah menetapkan zona (judul y 250, panggung y 460–1240, lebar 160–920) dan skala huruf (`TEKS`); views tidak menulis `fontSize` atau posisi bebas sendiri.
- **Karakter (hanya bila diminta):** pembawa tampil penuh hanya di Hook, Twist, Payoff, Cta. Di Setup/Explain tidak ada pembawa (cast boleh sebagai gambar di dalam pola, mis. Matahari). Tanpa permintaan, tidak ada karakter sama sekali.
- **Kunci (frame layar penuh):** untuk poin terpenting video, buat scene tersendiri dengan id `Kunci` (segment `explain`, boleh `Kunci2`), bukan lapisan di atas scene lain. Kalimat kuncinya dipisah menjadi baris/scene sendiri di `scenes.ts`. View memakai pola `Kunci` dari `src/explainers/pola` (judul paling banyak 6 kata dengan satu kata disorot, satu gambar besar yang boleh beranimasi, keterangan pendek, `warna` untuk keluarga warna latar, mis. merah untuk panas), layar penuh tanpa karakter dan tanpa Pembawa. Paling banyak 2 per video. Contoh: `src/videos/BateraiCepatHabis/views/Kunci.tsx`. Mekanisme cutaway lama (field `cutaway` di `scenes.ts`) sudah dihapus.
- **Objek (props):** status di registry `antre` → `draf` → `disetujui`. Konsep sulit digambar dari acuan (`design-references/props/<id>.*`). Hanya Ganjar yang mengubah status ke `disetujui`.
- **Gerbang storyboard:** setelah `views/` ditulis, render `<Nama>-Storyboard`, lihat gambarnya, perbaiki, lalu minta Ganjar menyetujui sebelum menganggap visual selesai. `npm run lint` memberi peringatan untuk pembawa di Setup/Explain, Explain tanpa pola, `fontSize` di views, dan objek `draf`.

## Arah visual dan branding (28 Nov 2026; tanpa gaya bawaan sejak 4 Des 2026)
Riwayat: pada 28 Nov 2026 Ganjar memilih paper-cut lightbox (versi 3D di `src/paper-cut/three/`) untuk video baru; pada 30 Nov 2026 bawaan dikembalikan ke Dark Chalk; **sejak 4 Des 2026 tidak ada bawaan: gaya dipilih Ganjar per video** (lihat "Tiga gaya visual"). Butir-butir di bawah yang menyebut paper-cut (penanda papan tulis, dua dunia lewat tangga warna, tokoh siluet kertas) hanya berlaku bila Ganjar memilih tema paper-cut untuk sebuah video.
- **Tanpa bawaan:** gaya dipilih Ganjar per video (4 Des 2026; sebelumnya dark-chalk 30 Nov–4 Des, paper-cut-3d 28–30 Nov). Video yang sudah dibuat tidak diubah kecuali diminta. Seri Legenda vs Sains · 01 (`TangkubanParahuLegenda`) dialihkan ke Dark Chalk atas permintaan Ganjar (30 Nov 2026).
- **Penanda papan tulis (rencana, belum diuji di render):** teks judul berkapur (`Teks` dark-chalk atau strip kertas `Judul3D`), plakat kayu berpapan tulis untuk nama seri, tanda air kapur dan kartu penutup `@dipapantulis`. Plakat sebagai overlay 2D di atas `ThreeCanvas` belum diuji. Nama seri legenda: **Legenda vs Sains** (diputuskan Ganjar, 28 Nov 2026; plakat "Legenda vs Sains · 01").
- **Dua dunia lewat tangga warna:** bagian legenda memakai tangga `hutan` (hijau-emas), bagian sains tangga `sains` (plum ke oranye), keduanya sudah ada di `TANGGA` (`src/paper-cut/palette.ts`); pergantian dunia = pergantian scene (tiap scene punya `Kotak3D` sendiri), dengan lampu padam sebentar pada kata "Tapi".
- **Tokoh siluet:** diizinkan Ganjar (28 Nov 2026) untuk video cerita bertokoh, berupa siluet kertas yang menyesuaikan karakter ceritanya, tidak berbicara; video non-cerita tetap tanpa tokoh kecuali diminta. Rig `Pekerja` di `src/videos/RelKeretaDipasang/assets/kit.tsx` dapat dipinjam.
- **Risiko yang sudah diketahui:** biaya produksi harian lebih besar daripada tema lama; `Lembar` belum punya rotasi; teks di dalam gambar belum ada selain `Judul3D`/`Teks`; belum ada pola penjelas versi kertas; waktu render dan kestabilan Studio untuk video banyak scene belum diukur. Bila jadwal harian tidak terkejar, kembali ke tema yang lebih murah (diskusikan dengan Ganjar).

## Tiga gaya visual (4 Des 2026)
**Gaya dipilih Ganjar per video; jangan berasumsi.** Bila permintaan tidak menyebut gaya, tanyakan dulu sebelum menjalankan `video:new`. Ketiganya sudah ada di kode; **pakai ulang pustaka yang ada, jangan membuat tema baru**.
| Gaya | `--tema` | Ciri | Pustaka |
|---|---|---|---|
| **Dark Chalk** | `dark-chalk` | papan tulis hijau tanpa bingkai, kapur putih, aksen emas, gerak patah-patah | `src/dark-chalk/` (lihat bagian di bawah) |
| **Kertas berpetak** | `kertas` | kertas putih hangat dengan petak tipis tinta topik, pola penjelas, stickman bila diminta | `src/explainers/pola`, `EduBackdrop` (lihat "Format stickman") |
| **Paper-cut 3D** | `paper-cut-3d` | kotak lampu kertas potong (WebGL); dipakai untuk seri **Legenda vs Sains**: tangga `hutan` (hijau-emas) = legenda, tangga `sains` (plum ke oranye) = sains, tokoh siluet kertas, penanda papan tulis (plakat dan `@dipapantulis`) | `src/paper-cut/three/`, `TANGGA` di `src/paper-cut/palette.ts` |
- `paper-cut` (versi SVG) masih tersedia sebagai varian paper-cut 3D yang lebih ringan.
- **Status `TangkubanParahuLegenda`:** dialihkan ke Dark Chalk (30 Nov 2026); versi paper-cut 3D-nya ada di riwayat git. Pola paper-cut 3D yang siap dipinjam: `RelKeretaDipasang` (`assets/kit.tsx`: rig `Pekerja`, `LapisPx`/`PijarPx`).
- **Design system "datar, imut, 3 nada"** (`design-system/edumotion-design-system/`) hanya berlaku untuk gaya Tako dan props lama (`src/props/`); tidak mengikat ketiga gaya di atas.

## Tema alternatif: Dark Chalk Storytelling (dicoba 12 Nov 2026)
**Tanpa bingkai kayu sejak 30 Nov 2026 (keputusan Ganjar):** `ShortEdu` memakai `PapanBackdrop bingkai={false}`; papan hijau penuh ke tepi layar. Berlaku untuk semua video Dark Chalk saat di-render ulang.
**Gerak patah-patah (arah Ganjar, 30 Nov 2026):** supaya konten tidak terasa seperti pelajaran yang membosankan, scene Dark Chalk yang bisa digerakkan dianimasikan (tokoh berjalan, menendang, benda melayang, gunung meletus), bukan hanya gambar statis atau pola Langkah. Geraknya sengaja **patah-patah** seperti animasi tangan (nilai gerak lewat `patah(frame)` di `src/dark-chalk/gerak.ts`, sekitar 10 gambar per detik); garis yang digambar bertahap tetap pakai frame biasa. Rig tokoh bersendi dan benda bergerak ada di `src/dark-chalk/objek/Tokoh.tsx` (`SangkuriangGerak`, `poseJalan`/`poseMarah`/`poseTendang`, `PerahuGerak`, `DebuTanah`); contoh pemakaian: `src/videos/TangkubanParahuLegenda/views/Explain1.tsx` dan `Explain2.tsx`. Tanpa karakter tetap bawaan; tokoh hanya untuk video cerita dan hanya bila Ganjar mengizinkan. Efek ke pengujian: video yang mulai memakai gerak dicatat sebagai perubahan gabungan.
Papan tulis hijau (varian navy tersedia) dengan bingkai kayu, garis kapur putih, dan aksen emas. Dipilih Ganjar sebagai tema percobaan; video pertama `EsBatuMengapung`. Seperti semua gaya, dipilih per video (lihat "Tiga gaya visual").
- **Cara pakai:** komposisi video memasang `<ShortEdu ... tema="dark-chalk" />` (dipasang otomatis oleh `video:new --tema dark-chalk`; prop `tema` di cangkang bawaannya `kertas` hanya untuk video lama). Cangkang menggambar papan bertekstur plus bingkai di belakang dan membungkus tiap scene dengan filter kapur (garis bergetar dan berbutir), jadi **view scene hanya menggambar isi**: tanpa `EduBackdrop`. Caption otomatis memakai tema `dark-chalk` (`src/themes/dark-chalk.ts`).
- **Pustaka:** `src/dark-chalk/` (baca README di sana): papan dan bingkai (PNG dirender sekali dari `TeksturPapan` dan `BingkaiKayu`), `Garis` (garis digambar), `Teks`, `Label`, `Kanvas` dan `Pop`, objek (`GelasAir`, `KubusEs`, `Batu`, `Molekul`/`MedanMolekul`), pola kapur di `src/dark-chalk/pola` (`SebabAkibat`, `Koreksi`, `Sorot`, `Bandingkan`, `Langkah`, `Kunci`; tata letak sama dengan pola biasa), dan tokoh `GanjarGaris` (stickman garis kapur, topi dan mantel detektif Sherlock Holmes) serta `GanjarDatar` (datar berkaos). Pakai warna dari `KAPUR` (`src/dark-chalk/palette.ts`). Teks kapur memakai font Patrick Hand dan diatur otomatis (1–2 baris seimbang, huruf mengecil bila tidak muat): view tidak menulis ukuran atau lebar sendiri. Tambahan: ikon `Ikon` dari Tabler (61 ikon, `src/dark-chalk/ikon/`, lembar `DarkChalk-Ikon`), goresan sketsa lewat prop `kasar` di `Garis` (roughjs), arsiran `Arsir`, dan debu kapur melayang; rinciannya di `src/dark-chalk/README.md`.
- **Tanpa tokoh diperbolehkan:** `EsBatuMengapung` tidak memakai pembawa maupun cast; Hook, Twist, Payoff, dan Cta berupa gambar kapur beranimasi. Pola kapur dihitung sebagai pola penjelas oleh `check-videos` (impor dari `dark-chalk/pola`).
- **Scaffold:** `npm run video:new -- <Nama> "<Judul>" --topic <topik> --tema dark-chalk` membuat `<Nama>.tsx` dengan `tema="dark-chalk"` dan view kosong tanpa latar.
- **Belum ada:** pose samping tokoh, dan aturan `check-videos` yang khusus tema ini (latar dan pembawa lama tetap diperiksa hanya bila dipakai).
- Objek kapur ada di `src/dark-chalk/objek/`, di luar `src/props`, jadi tidak lewat registry props lama; tinjauan Ganjar tetap perlu.

## Tema alternatif: Paper-cut Lightbox (ditambah 28 Nov 2026)
**Varian SVG yang lebih ringan dari paper-cut 3D; dipilih per video seperti gaya lain (lihat "Tiga gaya visual").** **Efek serat kertas mati secara bawaan**: `<Lapis serat>` (SVG) dan `<Kotak3D serat>` (3D) baru menggambar serat bila Ganjar memintanya (efek serat tetap tidak bawaan). Tepi terang atas tetap ada, tetapi **bayangan dimatikan untuk semua asset baru** (lihat aturan "Tanpa bayangan" di bawah).
Kotak lampu gelap berisi lembar kertas potong yang disinari dari belakang. Acuan: gaya `paper-lantern` ("Paper-cut Lightbox") di `/Users/ganjarhadiatna/Projects/lemo-opuscar/styles/paper-lantern/STYLE.md` (versi aslinya Three.js/WebGL; di sini ditulis ulang dengan SVG + filter). Pilihan per video seperti tema lain: `video:new --tema paper-cut`.
- **Aturan gaya:** lapis belakang terang dan tembus cahaya, lapis depan gelap dan pekat (tangga nilai = kedalaman, jangan dibalik); satu suhu warna per tumpukan (`TANGGA` di `src/paper-cut/palette.ts`: malam, senja, salju); cahaya hangat + satu aksen; gerak seperti kertas di tongkat (geser, putar, tumbuh dari satu tepi), tanpa squash dan morph.
- **Pustaka** `src/paper-cut/Kertas.tsx`: `Lapis` (satu lembar: badan berserat + tepi terang atas + bayangan gelap bawah + bayangan jatuh; `geser` untuk paralaks), `lereng` (punggung gunung bersudut), `Cahaya` (cahaya belakang; taruh setelah lapis belakang, sebelum lapis depan), `Nyala` (jendela/bulan berpijar, `nyala` 0..1 = saklar), `kedip`, `Kertas` (gerak kamera halus; dipasang ShortEdu), `LatarKotak`. Demo: komposisi `PaperCut-Demo` (folder Paper-Cut di Studio). Template scene: `scripts/templates/short-edu/scene-paper-cut.tsx.tmpl`.
- **Belum ada:** pola penjelas (Bandingkan, Langkah, dll.) versi kertas, teks sebagai strip kertas, tokoh siluet bersendi, kedalaman-bidang (DoF). Teks di gambar sementara pakai `Teks` dark-chalk atau caption saja. `check-videos` tidak meminta pola penjelas untuk impor `paper-cut/`.
- Warna di `src/videos/` tetap dari palet (`TANGGA`/`KOTAK`), bukan hex baru.
- **Judul hanya di frame 1 dan Cta (diputuskan Ganjar, 29 Nov 2026; berlaku untuk semua video paper-cut):** judul besar (`Judul3D`, strip kertas) hanya dipasang di scene Hook (penuh sejak frame 1, untuk sampul) dan scene Cta. Scene Explain, Kunci, dan Payoff tanpa judul; bila perlu penjelasan tambahan cukup teks keterangan kecil atau caption yang sudah ada, bukan strip judul. Video lama tidak diubah kecuali diminta.
- **Tanpa bayangan (diputuskan Ganjar, 29 Nov 2026; berlaku untuk paper-cut SVG dan 3D):** setiap asset/lapis baru dibuat tanpa bayangan. SVG: `<Lapis bayang={false}>` (mematikan filter bayangan jatuh dan salinan gelap di bawah bentuk). Kedalaman dibaca dari tangga nilai dan `geser`, bukan dari bayangan. Video lama tidak diubah kecuali diminta; bawaan pustaka tetap berbayang demi video lama, jadi flag wajib ditulis eksplisit.

## Tema alternatif: Paper-cut 3D (ditambah 28 Nov 2026, percobaan)
**Dipilih per video seperti gaya lain (lihat "Tiga gaya visual"); bawaan 28–30 Nov 2026.** Versi WebGL dari Paper-cut Lightbox, lebih dekat ke paper-lantern: cahaya belakang menembus tiap lapis menurut `trans`, bloom, DoF opsional. Pilih per video: `video:new --tema paper-cut-3d` (`ShortEdu tema="paper-cut-3d"`; caption memakai tema `paper-cut`).
- **Stack:** `three`, `@react-three/fiber`, `@remotion/three` (`<ThreeCanvas>`). `remotion.config.ts` sudah memasang `Config.setChromiumOpenGlRenderer("angle")` (tanpa itu WebGL jatuh ke SwiftShader yang sekitar 6x lebih lambat), jadi `remotion render`/`still` tidak perlu flag. Ukuran uji: demo 150 frame ≈ 6 dtk; `BulanBersinar3D` (sudah dihapus 28 Nov 2026) 879 frame (5 scene) ≈ 28 dtk di Mac 10 core, tanpa VO.
- **Pustaka** `src/paper-cut/three/`: `Kotak3D` (kanvas + spot + cahaya belakang + pascaproses; props `tangga`, `nyala` 0..1, `dolly` 0..1, `sumber`, `bloom`, `kabur`), `Lembar` (satu lapis; `z`, `trans`, `gambar(x)` dalam meter, `geser` untuk paralaks), `gunung`, `potong` (lubang), `Pijar` (jendela berpijar di belakang lubang), `Bulan3D`, `Judul3D` (strip kertas tumbuh dari kiri, `muncul` 0..1; hanya untuk Hook frame 1 dan Cta, lihat aturan "Judul hanya di frame 1 dan Cta"), `bahan.ts` (utilitas, `RONGGA`). Demo: `PaperCut3D-Demo` (folder Paper-Cut). Template: `scene-paper-cut-3d.tsx.tmpl`.
- **Aturan:** tiap scene memasang satu `<Kotak3D>` sendiri (satu konteks WebGL per scene; premount 2 dtk berarti paling banyak dua hidup bersamaan). Koordinat meter, y ke atas, z negatif = jauh (langit -0.14 … depan -0.03). Nilai lapis: belakang terang dan tembus (`trans` ≈ .9), depan gelap dan pekat (≈ .05). Warna dari `TANGGA`. **Tanpa bayangan (diputuskan Ganjar, 29 Nov 2026): setiap `<Lembar>` baru memakai `tanpaBayangan`** (tidak melempar dan tidak menerima; berlaku juga untuk objek di depan, mis. kapal, pekerja, kendaraan, sehingga `tanpaTerima` tidak dipakai lagi). Judul juga tanpa bayangan; atas strip di bawah y ≈ 0.19 m (safe zone). Gerak hanya dari `useCurrentFrame()`/`at()`.
- **`hidup` dan lembar kecil:** `Lembar`/`Pijar` menerima `x`, `y` (pusat, meter), `w`, `h` (ukuran kanvas), dan `hidup` (lukis ulang tiap frame; closure terbaru dipakai lewat ref, jadi aman di render video). Gerak murah = lembar statis + `geser`; bentuk yang berubah (lengan pekerja, ekskavator) = `hidup` pada lembar kecil. Contoh lengkap: `src/videos/RelKeretaDipasang/assets/kit.tsx` (bentuk digambar dalam piksel adegan lalu dipetakan ke meter lewat `LapisPx`/`PijarPx`).
- **Video percobaan:** `RelKeretaDipasang` (28 Nov 2026) kini bertema `paper-cut-3d` (senja; pekerja bersendi, kereta, ekskavator; render 6 scene ≈ 25 dtk). `BulanBersinar3D` dihapus Ganjar 28 Nov 2026; polanya (Pijar `hidup`, Bulan3D, kisi 100 kotak) tetap ada di riwayat git. `Pijar` memakai blending aditif, jadi `nyala=0` = tak terlihat (bukan hitam).
- **Belum ada:** DoF yang terlihat jelas (bawaan mati), pola penjelas versi 3D, tokoh siluet bersendi, transisi tirai/iris, teks rata kiri pada strip. Belum diuji di video penuh dengan banyak lapis/scene; ukur waktu render dan kestabilan Studio sebelum dipakai produksi. `npm audit` melaporkan kerentanan di dependensi; belum diperiksa asalnya.

## Audiens dan posisi akun (disepakati Ganjar, 31 Okt 2026; diperbarui 4 Des 2026)
- **Audiens:** orang Indonesia usia 15–25 yang penasaran (SMA sampai awal kuliah); materi tetap bisa dipahami anak SMP. Belum menargetkan anak SD (nada dan aturan platform berbeda; perlu dicek dulu).
- **Handle:** `@dipapantulis` di Instagram, TikTok, dan YouTube (lihat "Identitas akun").
- **Posisi:** satu pertanyaan 5W1H dijawab dalam satu video pendek, dibawakan satu narator di luar layar (bukan dijelaskan Tako); sejak 28 Nov 2026 dalam bentuk cerita (lihat "Metodologi cerita").
- **Pembeda:** (1) format pendek vertikal, satu pertanyaan per video, Hook selalu pertanyaan 5W1H dan langsung dijawab (tanpa tebakan keliru); (2) cerita lebih dulu, konsep sains menyusul; (3) tiga gaya visual yang dipilih per video ("Tiga gaya visual"). Ciri lama "Tako cerdas tapi salah paham" dan tebakan keliru + Twist tidak dipakai lagi.
- **Akun berdiri sendiri:** jangan menyebut Coderium atau akun pribadi Ganjar di konten (naskah, visual, caption, bio).
- **Pilar konten (karakter):** Tubuh manusia (Jantung), Bumi & antariksa (Bumi), Cuaca & air (Awan, Tetes), Teknologi (Robo), Sejarah (Raka), Fakta umum (Buku).
- **Komposisi awal:** IPA sekitar 70%, sisanya sejarah dan teknologi. Ini hipotesis kerja dari riset kecil (satu akun pembanding, sampel kecil, label dibuat sendiri); data video nyata yang menentukan, jangan diperlakukan sebagai fakta.
- Masih terbuka: daftar topik uji, kelayakan Creator Rewards di Indonesia (belum diverifikasi), aturan platform untuk konten yang menyasar anak.
- Ringkasan riset: Claude Doc "Riset Niche IPA vs IPS: Animasi Edukasi" (https://claude.ai/artifact/WrCm3FuaeZGbqGXYJxJivL).

## Identitas akun (diputuskan Ganjar, 13 Nov 2026)
- **Handle:** `@dipapantulis` (Instagram, TikTok, YouTube). Ganjar sudah mengecek kosong di Instagram dan TikTok; YouTube belum dikonfirmasi.
- **Nama tampilan:** Instagram `Animasi Edukasi · Fakta Unik`; TikTok `Di Papan Tulis | Animasi`; YouTube `Di Papan Tulis · Animasi Edukasi`.
- **Bio Instagram:**
  ```
  Hai, yang lagi penasaran 👋
  1 pertanyaan, 1 animasi, setiap hari.
  Tubuh, alam, antariksa, sejarah, teknologi.
  Follow, cari tahu bareng 👇
  ```
  **Bio TikTok:** `Satu pertanyaan, satu animasi, tiap hari ✏️ Follow 👇`.
  **Deskripsi YouTube:** `Animasi edukasi di papan tulis hijau. Tiap video menjawab satu pertanyaan: kenapa, bagaimana, apa, siapa, kapan, atau di mana. Video baru setiap hari. Topik: tubuh, alam, antariksa, sejarah, teknologi.`
- **Aturan:** akun berdiri sendiri (tanpa tautan atau nama Coderium dan @ganjar_hadiatna, tanpa nama pribadi, tanpa nama karakter di nama akun). Frasa "oh iya ya" tidak lagi dipakai di bio.
- **Jadwal: 1 video setiap hari (diputuskan Ganjar 27 Nov 2026 untuk mengejar jam tayang; sebelumnya 3 video seminggu).** Kerjakan per paket mingguan (naskah, VO, render) dan jadwalkan lewat Scheduled content Instagram. Fakta tetap bersumber dan variasi format dijaga (risiko templat YouTube). Evaluasi setelah 14 hari; bila kualitas turun, kembali ke 4–5 video seminggu. Bila jadwal berubah, ubah bio di semua platform.
- **Data awal Instagram (screenshot Ganjar, 27 Nov 2026):** 17 unggahan, 9,5 ribu views dan 7,4 ribu penonton dalam 30 hari (hampir semuanya non-follower), tetapi hanya 6 follower dan komentar atau send hampir nol. Jangkauan berjalan; kelemahannya konversi follow dan interaksi. Video terbaik: es batu mengapung (2 ribu views, rasio like sekitar 4,4%).
- **Dasar pembanding per video (screenshot Ganjar, 28 Nov 2026):** `TsunamiTerjadi` (22 jam): 389 views, rata-rata tonton 12,87 dtk dari 49 dtk, retensi sekitar 50% di dtk 3–4 dan sekitar 33% di dtk 6, 11 like, 0 komentar, 0 share, 1 save, 0 follower baru. `EsBatuMengapung` (8 hari): 1,9 ribu views, rata-rata 19,16 dtk dari 56 dtk, retensi sekitar 50% di dtk 6 dan sekitar 10% di akhir, 88 like, 1 komentar, 1 share, 17 save. Kedua video nyaris tidak menambah follower (total 6). Kesimpulan kerja: isi video cukup, **hook dan alasan follow** yang lemah; jangkauan bukan hambatan. Angka sampel kecil, jangan dibaca sebagai pasti.
- **Bio dan deskripsi di atas ditahan**: menyebut "papan tulis hijau" dan belum mengikuti arah visual dan konsep cerita terbaru. Tulis ulang bersama Ganjar setelah konsep final sebelum dipasang.
- **Catatan platform (dicek 13 Nov 2026 dari ringkasan media, bukan teks kebijakan resmi; cek ulang berkala):** TikTok: aktifkan label konten AI untuk video bersuara ElevenLabs. YouTube: konten generik atau berulang berbasis templat berisiko untuk monetisasi, jadi variasikan visual, jenis pertanyaan, dan cara menjelaskan; hindari persona AI yang memberi nasihat medis atau hukum. Instagram: penalti menyasar unggahan ulang konten orang lain, bukan animasi orisinal.

## Struktur video (wajib, tanpa pengecualian)
Semua video edukasi memakai struktur folder yang sama supaya video baru tidak berbeda-beda bentuknya.

**Membuat video baru, termasuk saat diminta lewat `/remotion-create`:** jangan membuat proyek baru, jangan menulis komposisi langsung di `Root.tsx`, dan jangan meniru struktur video lain secara manual. Jalankan:

```bash
npm run video:new -- <NamaPascalCase> "<Judul>" --topic <tubuh|cuaca|ilmu|planet|sejarah|teknologi|air|alam|ai> --tema <kertas|dark-chalk|paper-cut|paper-cut-3d> [--cast <id,id>] --voice aldo
```

Skrip itu membuat folder berikut dan mendaftarkannya di `src/videos/index.ts` (yang dibaca `Root.tsx`):

```
src/videos/
  index.ts                  daftar VIDEOS (diisi skrip, jangan diubah tangan)
  _shared/                  kit bersama: ShortEdu (cangkang), types, timing, voices, voiceover, video
  <Nama>/
    README.md               status dan cara render
    script.md               naskah + tabel shot + objek + fakta/sumber (sumber kebenaran, disetujui Ganjar dulu)
    scenes.ts               META dan BASE_SCENES (id, segment, lines[{who: "narator",text,dur}]); dibaca juga oleh scripts/vo-lines.mjs
    <Nama>.tsx              komposisi: <ShortEdu scenes renderers vo />
    index.ts                ekspor VIDEO (id, durasi dari audio/estimasi, 1080x1920, 30 fps)
    voiceover.ts            tiga baris: createVoiceover({ voices: { narator: VOICES.<suara> } })
    voiceover.json          manifest, dibuat otomatis oleh vo-process.py
    voiceover-files.ts      dibuat otomatis, jangan diubah tangan
    voiceover/              mp3 hasil VO (otomatis)
    views/                  satu <SceneId>.tsx per scene + index.ts (RENDERERS)
    props/                  opsional: objek khusus video ini
    assets/                 opsional: aset khusus video ini
```

Aturan:
- Nama folder = id komposisi = `META.id` (PascalCase). Id scene PascalCase dan sama dengan nama berkas di `views/`: `Hook`, `Setup`, `Twist`, `Explain`/`Explain1..n`, `Payoff`, `Cta`.
- Urutan cerita baku (format baru, 13 Nov 2026): Hook (pertanyaan 5W1H) → Explain (satu atau lebih) → Payoff → Cta, ditambah paling banyak 2 scene `Kunci` (ditegakkan `check-videos`). Setup dan Twist hanya ada di enam video lama. Ubah `--scenes` hanya bila naskah memang berbeda (mis. video cerita memakai Explain1..4). Scene `Kunci` belum diterima `--scenes`; tambahkan manual di `scenes.ts` dan `views/`.
- `--tema` dipilih Ganjar per video (tanpa bawaan); `--voice aldo` untuk semua video narator.
- Video bercerita tetap memakai id scene yang sama; kerangka cerita (ABT, Story Spine, dll.) dicatat di `script.md` bagian "Kerangka cerita", bukan lewat id scene baru.
- **Alur kerja:** `script.md` disetujui Ganjar → isi `scenes.ts` dari naskah → tinjau tempo dalam mode animatik → objek yang belum ada dicatat di registry (`antre`) lalu dibuat di `src/props/<domain>/` → tulis `views/` → tinjau di Studio dengan `<ShortEdu safeZone />` → VO (dengan persetujuan Ganjar) → render. **Caption unggahan dan tag** (Instagram, TikTok, YouTube Shorts) wajib ditulis di bagian "Caption unggahan dan tag" pada `script.md` tiap video, tanpa menunggu diminta (templat di `video:new`, aturan di skill `edumotion-naskah`).
- Objek yang bisa dipakai ulang masuk `src/props/<domain>/`, komponen penjelas lintas video masuk `src/explainers/`. Folder `props/` di dalam video hanya untuk objek yang tidak akan dipakai ulang.
- Jangan menulis warna heksadesimal di `src/videos/<Nama>/`; pakai `useTheme()` atau `TOPIC_COLORS` (`src/themes/topics.ts`).
- Durasi scene mengikuti audio; sebelum audio ada, memakai `dur` dari naskah. Jangan menulis durasi tetap di komposisi.
- **Gerak mengikuti kata narator.** Di `views/`, picu objek dengan `at("kata kunci")` dari `SceneProps` (frame saat kata itu mulai diucapkan), bukan pecahan durasi (`frames * 0.5`) atau angka frame tetap. Dengan audio, `at()` memakai stempel waktu per kata dari ElevenLabs; tanpa audio, perkiraan porsi huruf. `check-videos` menolak kata kunci yang tidak ada di narasi scene. Ubah kata di naskah berarti cek ulang `at()` di view-nya.
- **Mode animatik:** set prop `animatic: true` di panel props Studio. Visual scene diganti kartu (bagian, scene, narasi, bilah waktu); audio, caption, dan SFX tetap. Pakai untuk menyetujui tempo naskah/VO sebelum `views/` ditulis. Scene tanpa view juga otomatis tampil sebagai kartu animatik.
- **Lembar storyboard:** tiap video punya komposisi `<Nama>-Storyboard` (folder Storyboard di Studio): semua scene dalam satu gambar, dibekukan sesaat sebelum kalimat terakhirnya selesai, dengan caption. Render: `npx remotion still src/index.ts <Nama>-Storyboard out/<Nama>-storyboard.png`. Lihat lembar ini setiap kali mengubah `views/` dan sebelum menyatakan visual selesai.
- Caption otomatis dari `lines[].text` (dipecah maksimal 2 baris); jangan menggambar subtitle sendiri.
- `npm run lint` menjalankan eslint, tsc, dan `scripts/check-videos.mjs` (menolak struktur video yang menyimpang, `who` selain `narator`, SFX melebihi batas, latar selain kertas, dan `TakoCharacter`; memberi peringatan bila audio VO usang terhadap teks) dan `scripts/lint-props.mjs` (menolak props dengan hex di luar palet, keacakan, tanpa `PropFrame`, atau belum tercatat di registry). Jalankan sebelum menyatakan selesai.
- Skrip lama `new-video.mjs` dan `from-draft.mjs` sudah dipensiunkan; jangan dipakai.

## Design system (wajib diikuti)
**Hanya untuk gaya Tako dan props lama (`src/props/`)**, bukan untuk Dark Chalk, kertas berpetak, atau paper-cut 3D (lihat "Tiga gaya visual"). Lokasi: `design-system/edumotion-design-system/` (baca `readme.md`, `props/STYLE.md`). Tema Remotion: `src/themes/edumotion.ts` (`theme="edumotion"`).
- Diturunkan dari gaya Tako: datar, imut, **3 nada** per objek (main, rim, shine), garis berujung bulat.
- Satu topik = satu keluarga warna (`theme.json` → `color.topics`), warna asalnya dari karakter cast. Jangan menulis hex baru di komponen; ambil dari tema atau palet topik.
- Maksimal 5 warna unik per objek; stroke objek 8, anggota badan 20. Tipografi Nunito 700/800.
- Satu sorotan (`highlight`) per adegan.
- Objek baru: ikuti `props/STYLE.md`, lalu catat di `props/registry.md` (wajib; `lint-props` gagal bila belum tercatat). Saat storyboard, pilih dari registry; objek yang belum ada ditandai `antre`, jangan digambar asal.
- Kaya visual datang dari komposisi, gerak, dan kamera, bukan dari banyaknya gambar unik. Pakai ulang objek dengan warna topik berbeda.

## Peta kode
- `src/characters/tako/`: rig Tako (`TakoCharacter`, ekspresi, animasi, `assets/palette.ts`).
- `src/characters/cast/`: 18 karakter (awan, bumi, jantung, raka, buku, robo, tetes, claude, ganjar, hape, komputer, otak, matahari, baterai, bulan, atom, petir, api). 17 digambar dengan `CastRig`; **`ganjar` digambar sebagai stickman** (`src/characters/ganjar/`, diambil dari remotion-web, diputuskan Ganjar 12 Nov 2026) tetapi tetap dipakai lewat `<CastCharacter id="ganjar" />` dengan ekspresi dan animasi yang sama (dipetakan di `GanjarCast.tsx`). Untuk 14 ekspresi dan 13 gestur stickman yang lengkap, pakai `GanjarStickman` langsung. `npm run cast:export` tidak mengekspor Ganjar. Warna topik: `claude` memakai topik `ai` (oranye); tujuh karakter pertama dan karakter baru lain memakai topik yang sudah ada atau belum punya topik sendiri (Hape, Komputer, Otak, Matahari, Baterai, Bulan, Atom, Petir, Api, dan Ganjar belum). `ganjar` adalah karakter manusia (pemilik akun), bukan pilar topik. Rig bersama (`CastRig`) untuk 17 karakter, tiap karakter berupa `CastDefinition`; Ganjar memakai stickman. Pakai `<CastCharacter id=... />`.
- `src/dark-chalk/`: tema Dark Chalk Storytelling (papan bertekstur + bingkai kayu, garis kapur, objek, ikon, pola kapur, `GanjarGaris`/`GanjarDatar`); lihat "Tema alternatif" di atas dan `src/dark-chalk/README.md`.
- `src/assets/backdrops/`: latar (`plain`, `outdoor`, `workspace`, `edu` dengan 20 jenis termasuk `laut`, `dapur`, `jalanRaya`, `warna` (latar warna polos untuk Hook dan Cta), dan `kertas` (bawaan, satu-satunya yang dipakai video); `sketch` untuk stickman lama). Waktu hari: siang/sore/malam atau 0..1. Baca `README.md` di folder itu. Blok `block` dinonaktifkan karena preview crash.
- `src/assets/camera/`: kamera virtual 2D (`ShotCamera`, `framing`, layout SplitScreen/PictureInPicture/InsertCard). Baca `README.md`.
- `src/assets/screens/`: mock layar (BrowserMock, CodeEditor, Terminal, dll.), kebanyakan untuk video coding.
- `src/themes/`: tema `edumotion` (`edumotion.ts`), `topics.ts` (`TOPIC_COLORS`, `EDU_PLAIN`, `HIGHLIGHT`).
- `src/assets/sfx/`: pustaka SFX sintetis (`SFX`, `SfxName`), dibuat `python3 scripts/sfx-generate.py` (tanpa kredit). Video memakainya lewat `Scene.sfx` di `scenes.ts` (`{ sfx, at, every?, times?, volume? }`, detik dari awal scene).
- `src/explainers/pola/`: pola penjelas (Judul, Fase, Muncul, Kartu, Bandingkan, Langkah, SebabAkibat, Sorot, AngkaBesar, Koreksi, Kunci) dan tata letak bersama (`AREA`, `TEKS`). Contoh pemakaian lengkap: `src/videos/LangitBiru/views/`.
- `src/explainers/`: Caption, HookText, Counter, PhaseBar, GuessCard, EduBack (+ `beat`), SafeZoneGuide, CorrectionCard (Twist: tebakan umum dikoreksi), Callout, Lensa (kaca pembesar; dulu bernama Cutaway), BarCompare, Timeline, MetaphorSwap, Transition (`swipe`/`iris`/`bars`, belum dipasang di `ShortEdu`), ProgressDots, EndCard, ThumbnailCard. Tinjau semuanya di komposisi `ExplainersDemo` dan `ThumbnailDemo`.
- `src/props/`: objek SVG berkontrak (`PropFrame`, viewBox 800), tercatat di `props/registry.md` dan dicek `scripts/lint-props.mjs`. Folder: `body/`, `umum/`, `antariksa/`, `cuaca/`, `teknologi/`, `sejarah/`. Lembar peninjauan: Still `PropsSheet`.
- `src/assets/effects/`: Confetti, Sparkle, SpeedLines, PopBurst, Bubbles (deterministik, `seeded`). Demo: `EffectsDemo`.
- `src/videos/`: video edukasi, lihat "Struktur video".
- `src/Root.tsx`: menu Remotion Studio, dikelompokkan per Folder: **Video** (semua video dari `VIDEOS`), **Storyboard**, **Dark-Chalk** (demo dan lembar tinjauan tema), **Demo** (`TakoCastDemo`, `ExplainersDemo`, `EffectsDemo`, dkk.), **Lembar** (Still `PropsSheet`, `ThumbnailDemo`, `EduBackdrops`, `TakoCastExpressions`). Id komposisi tidak berubah oleh folder. Jangan menambah komposisi video langsung di sini.

## Kondisi saat ini dan celah (per 4 Des 2026)
- **29 video** di `src/videos/`; `npm run check-videos` lolos ("Struktur video OK"). 27 punya VO; `NabiAdamTinggi` dan `SuaraRekaman` belum. Daftar centang di `README.md` tiap video banyak yang tertinggal dari keadaan sebenarnya (mis. VO sudah ada tapi belum dicentang); cek `voiceover.json` dan `npm run lint` sebelum memercayainya.
- **Enam video masih berstruktur lama** (Setup dan Twist): `BateraiCepatHabis`, `DinosaurusPunah`, `EsBatuMengapung`, `NabiAdamTinggi`, `PenemuNol`, `SuaraRekaman`. Ubah hanya bila Ganjar memintanya.
- **`TangkubanParahuLegenda`** (Legenda vs Sains · 01): bertema Dark Chalk sejak 30 Nov 2026; VO sudah ada (8 baris, cocok dengan naskah, tanpa peringatan usang). README-nya masih menulis tema `paper-cut-3d` dan VO belum dibuat; perbarui saat menyentuh video ini. Storyboard menunggu persetujuan Ganjar.
- **Uji tema air vs bukan air (rencana, belum ada di repo):** enam naskah draf 1 menunggu persetujuan Ganjar. Air: `GelasBerembun`, `TitikDidihGunung`, `GaramEs`; bukan air: `SendokDingin`, `BayanganSore`, `MagnetKulkas`. Satu variabel (tema), enam video tayang selang-seling, semuanya gaya Dark Chalk, jam tayang belum ditentukan. **Jangan ubah detik awal keenam video** (lihat "Catatan uji"). Rencana tertulis disebut di `claude/rencana-uji-tema-air-2026-12-04.md`, tetapi berkas itu belum ada di repo.
- **TeslaEdison (rencana, belum ada di repo; di luar uji):** narasi disetujui Ganjar; brief visual paper-cut 3D dengan tokoh `TeslaKartun`, `EdisonKartun`, dan `Batchelor` (kecil), tanpa karakter narator; VO suara Aldo dibuat belakangan. Ini perubahan gabungan; hasilnya tidak bisa dipisahkan ke satu penyebab.
- **Diagnosis (dugaan, sampel kecil):** penonton paling banyak hilang di detik 1–6. Median retensi TikTok di detik 6: sekitar 28% untuk format baru, sekitar 37% untuk format lama. Langkah berikut: audit detik 0–6 di repo ini, lalu uji satu variabel setelah uji tema air selesai.
- Fakta yang belum bersumber di video lama (mis. `DinosaurusPunah`, jalur darah sendiri di `JantungTidakCapek`) harus diverifikasi di `script.md` sebelum tayang.
- `video:new --scenes` belum menerima `Kunci`. Pesan peringatan `check-videos` untuk Pembawa masih menyebut Setup/Twist (kosmetik).
- Topik `ai` ada di kode, tetapi pilar konten belum memuat AI atau "Sains dasar" (Atom, Api); keputusan posisi akun menunggu Ganjar. Props topik (antariksa, cuaca, teknologi, sejarah) dibuat di muka tanpa naskah; hapus yang tidak terpakai bila perlu.
- Belum ada: musik latar. Sebagian dokumentasi (backdrops, camera) menyebut video dan karakter dari proyek lama yang tidak ada di `src/`; perlakukan sebagai referensi.

## Voice over (ElevenLabs) dan keamanan
- Skill proyek (sumber di `.agents/skills/`, dibaca agent mana pun; `.claude/skills/` berisi symlink ke sana): `edumotion-video` (pintu masuk membuat atau mengubah video), `edumotion-naskah` (menulis `script.md`), `edumotion-vo` (alur voice over berbayar). Skill Remotion yang dipertahankan: best-practices, markup, captions, create, docs, render, studio, upgrade. Edit skill hanya di `.agents/skills/`.
- **Model TTS bawaan: `eleven_v4`** (diputuskan Ganjar, 13 Nov 2026), diatur di `DEFAULT_MODEL` (`src/videos/_shared/voices.ts`). Video boleh menimpa lewat `model: "..."` di `voiceover.ts`, tapi jangan tanpa alasan. Mengganti model membuat semua baris `berubah` (audio usang) dan perlu generate ulang dengan persetujuan.
- `scripts/vo-generate.mjs --video <Nama>` memakai kredit ElevenLabs berbayar. **Tampilkan jumlah baris dan huruf, lalu minta persetujuan Ganjar sebelum menjalankan**; jangan memakai `--yes` tanpa izin.
- `.env.local` berisi API key. Jangan dibaca, dicetak, di-commit, atau disalin ke tempat lain.
- `scripts/vo-lines.mjs --video <Nama>` (daftar baris dan status, tanpa kredit), `vo-generate.mjs --video <Nama>` (memakai kredit, endpoint `with-timestamps`), `vo-process.py` (olah audio, simpan waktu per kata sebagai `words` di manifest); keluaran mentah (mp3 + `.align.json`) ada di `out/vo-raw/`. Audio lama tanpa `words` tetap jalan dengan perkiraan. Kontraknya: `scenes.ts` mengekspor `BASE_SCENES`, `voiceover.ts` mengekspor `VO_VOICES`, `VO_MODEL`, `VO_SPEED`, `VO_MANIFEST`, `lineId`, `ttsText`.
- **Suara (ElevenLabs, bahasa Indonesia):**
  - Sudah didengar dan disetujui Ganjar (dulu sebagai suara Tako): **Aldo** `H7dnu83omjrDrtfihMsb` dan **Zulfa** `qXOoUJU1h7AiwSe4ltRA`. **Aldo adalah suara narator** (keputusan Ganjar, 11 Nov 2026); Zulfa cadangan.
  - Jefri `1ijzBXcD3AIVH8RGMcQd`: **usang** (dulu calon narator untuk uji A/B yang sudah selesai); jangan dipakai. Komentar "versi B" di `voices.ts` ikut usang.
  - Nilasari `NPDHDOOQCSyifTJZOe6J`: belum didengar, tidak dipakai.
  - Ari Eko `Se50W0zoqlDUbFxvcN9h` hanya untuk video dialog bertema coding, bukan untuk edumotion.
  - Katalog suara ada di `src/videos/_shared/voices.ts`; video memilihnya lewat `--voice` saat scaffold. Jangan menulis voice id di tempat lain. Peta lama (`ganjar`, `robot`) berasal dari proyek video lain dan sudah tidak dipakai.
  - Tes suara hanya dengan persetujuan Ganjar (kredit berbayar).

## Cara bekerja dengan Ganjar
- Ganjar berbicara bahasa Indonesia; gunakan "aku" dan "kamu" (bukan "gue/lo"), nada hangat seperti mentor.
- Ganjar tech lead frontend (JavaScript/TypeScript); boleh teknis, tapi jelaskan alasan keputusan desain.
- Usulkan arah dulu untuk keputusan besar (gaya visual, posisi akun, struktur), lalu bangun setelah disetujui. Untuk hal kecil, kerjakan dan laporkan.
- Verifikasi sebelum menyatakan selesai: `npm run lint`, dan lihat hasil di Remotion Studio untuk perubahan visual.
