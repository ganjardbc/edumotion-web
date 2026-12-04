# edumotion-web

Proyek Remotion untuk akun animasi edukasi `@dipapantulis` (Instagram, TikTok, YouTube): video pendek vertikal 30–120 detik, **satu narator**, **pendekatan cerita**. Proyek masih lokal. Ringkasan untuk agent lain: [AGENTS.md](AGENTS.md). Skill proyek ada di `.agents/skills/` (`.claude/skills/` hanya symlink): `edumotion-video`, `edumotion-naskah`, `edumotion-vo`.

Rujukan lanjutan (baca bila perlu, tidak wajib tiap sesi):
- [docs/tema.md](docs/tema.md): rincian pustaka Dark Chalk, kertas berpetak (stickman), paper-cut SVG dan 3D, design system Tako, riwayat arah visual.
- [docs/akun.md](docs/akun.md): audiens, posisi, identitas akun (bio, nama tampilan), data Instagram, catatan platform.
- Status tiap video: `src/videos/<Nama>/README.md` bagian "Status". Jangan menulis status per video di sini.

## Perintah
- `npm run dev`: Remotion Studio · `npm run build`: bundle
- `npm run lint`: eslint, tsc, `check-videos`, `lint-props`. **Jalankan sebelum menyatakan selesai.**
- `npm run video:new -- ...`: satu-satunya cara membuat video (lihat "Struktur video").
- `npm run foto:ambil -- <Nama> (<url> | --cari "kata" [--pilih n]) [--nama x]`: foto ke `public/<Nama>/`, sumber dicatat di `script.md`. Bawaan hanya sumber berlisensi bebas (Wikimedia Commons, Unsplash, Pexels, Pixabay, NASA); url lain butuh `--paham-risiko`.
- `npm run cast:export`: ekspor paket cast ke `design-references/tako_cast/`. Skrip lama `new-video.mjs` dan `from-draft.mjs` sudah pensiun.

## Format video (berlaku sejak 13 Nov 2026)
- Kanvas **1080×1920, 30 fps**, 30–120 detik; durasi scene mengikuti audio VO (sebelum ada audio: `dur` naskah).
- Animasi hanya dari `useCurrentFrame()`. Tanpa `setTimeout`, CSS animation, atau `Math.random()` tanpa seed.
- **Struktur: Hook → Penjelasan → Payoff → Cta.** Tanpa tebakan keliru dan tanpa Twist. Setup/Twist hanya ada di enam video lama (ditandai di README-nya); ubah hanya bila Ganjar meminta.
- **Hook:** satu pertanyaan 5W1H (kenapa, bagaimana, apa, siapa, kapan, di mana), paling banyak 6 kata, muncul di 3 detik pertama. **Teks hook di layar = narasi = caption.** Penjelasan langsung menjawabnya.
- **Satu ide per video. Satu narator** (`who: "narator"`), **suara Aldo, di luar layar.**
- **Tanpa karakter di layar** kecuali Ganjar memintanya per video. Tokoh yang diminta hanya bereaksi, tidak berbicara, dan tidak tampil di Explain atau Kunci.
- **Bahasa:** kalimat sekitar 12 kata, satu gagasan per kalimat, kata sehari-hari, menyapa "kamu". Istilah ilmiah hanya bila perlu dan langsung dijelaskan. Fokus pada penjelasan, bukan lelucon.
- **Scene `Kunci`** (layar penuh, poin terpenting): paling banyak 2 per video.
- Caption otomatis dari `lines[].text`, maksimal 2 baris; jangan menggambar subtitle sendiri. Safe zone teks penting: atas 220, bawah 480, kiri 64, kanan 160 px.
- **SFX hemat:** paling banyak 1 cue per scene, 4 per video, `times` paling banyak 4; hanya di momen penting, tanpa `whoosh` tiap pergantian scene.

## Metodologi cerita
Penonton paling banyak hilang di detik 1–6, dan follow serta interaksi hampir nol; yang lemah adalah **hook dan alasan follow**, bukan isi. Video dibangun sebagai cerita. Konsep "kelas, murid, dan PR" **ditahan** Ganjar: jangan dipakai.

| Kerangka | Cocok untuk | Bentuk |
|---|---|---|
| **ABT** | sains dan mitos | yang dipercaya → tapi ternyata → karena itu |
| **Story Spine** | tokoh, sejarah, legenda | Dahulu → Setiap hari → Sampai suatu hari → Karena itu → Akhirnya → Sejak itu |
| **Pengandaian** | fenomena yang bisa dialami | "Bayangkan kamu…" → kejadian → "apa benar?" → jawaban |
| **Legenda vs sains** | legenda dengan penjelasan alam | legenda dulu, lalu "Tapi" → sains; sekitar 60% sains, 40% legenda |

1. Hook mendahului kerangka; cerita dulu, konsep sains menyusul. Satu tokoh (atau "kamu"), satu masalah.
2. **Beat 1,5–3 detik:** gambar utama berganti tiap beat, tiap beat membawa informasi baru. Scene lebih dari 3 detik dibagi jadi beat di dalam view (dipicu `at("kata")`); memecah scene di `scenes.ts` butuh persetujuan Ganjar.
3. **Alasan follow di detik 20–25** (janji lanjutan atau seri) + tag kecil `@dipapantulis`.
4. Cta: pertanyaan tentang penonton yang mengundang komentar, juga ditulis di caption unggahan. Referensi ilmiah di caption, bukan narasi.

**Fakta dan sumber (wajib):**
- **Setiap angka dan klaim bersumber** (tabel fakta di `script.md`). Sumber yang bertentangan ditulis sebagai perbedaan, bukan dipilih diam-diam.
- Sumber sekunder (artikel, Wikipedia) dicek ke makalah atau lembaga aslinya; bila belum, tandai "belum terverifikasi".
- Klaim belum pasti ditulis "diduga" atau "kemungkinan". Pengandaian tidak menambah fakta yang tidak ada di sumber.
- Legenda diawali "konon"; detail gelap dibuang kecuali inti alur yang diminta Ganjar (disebut singkat). Tafsiran ("ingatan leluhur") hanya sebagai pertanyaan.

**Mengukur** (di README video): retensi detik 6, komentar, share, save, follower baru. Catat apa yang diubah tiap video; mengubah banyak hal sekaligus membuat sebabnya kabur.

## Visual penjelas
- **Brief visual dulu:** tiap scene di `script.md` punya Pola, Objek utama, Label (≤3, tiap label ≤3 kata), dan "kata kunci → aksi"; disetujui Ganjar bersama naskah.
- **Explain memakai pola penjelas** (`src/explainers/pola` atau `src/dark-chalk/pola`): `Bandingkan`, `Langkah`, `SebabAkibat`, `Sorot`, `AngkaBesar`. Satu pola per fase, paling banyak dua fase per scene. Pola menetapkan zona dan skala huruf; views tidak menulis `fontSize` atau posisi teks sendiri.
- **Kunci:** scene tersendiri `Kunci`/`Kunci2` (segment `explain`) dengan pola `Kunci` (judul ≤6 kata, satu kata disorot, satu gambar besar, keterangan pendek), tanpa karakter. Contoh: `src/videos/PesawatTerbang/views/Kunci.tsx`.
- **Objek (props):** registry `antre` → `draf` → `disetujui`; hanya Ganjar yang menyetujui.
- **Gerbang storyboard:** setelah `views/` ditulis, render `npx remotion still src/index.ts <Nama>-Storyboard out/<Nama>-storyboard.png`, lihat, perbaiki, lalu minta persetujuan Ganjar.

## Tiga gaya visual
**Gaya dipilih Ganjar per video, tanpa bawaan. Bila belum disebut, tanyakan; jangan berasumsi.** Pakai ulang pustaka yang ada; jangan membuat tema baru. Rincian di [docs/tema.md](docs/tema.md).

| Gaya | `--tema` | Ciri | Pustaka |
|---|---|---|---|
| **Dark Chalk** | `dark-chalk` | papan hijau tanpa bingkai, kapur putih, aksen emas, gerak patah-patah (`patah(frame)`) | `src/dark-chalk/` (+ README) |
| **Kertas berpetak** | `kertas` | kertas putih berpetak tinta topik, pola penjelas, stickman bila diminta | `src/explainers/pola`, `EduBackdrop` |
| **Paper-cut 3D** | `paper-cut-3d` | kotak lampu kertas potong (WebGL). Seri **Legenda vs Sains**: tangga `hutan` (hijau-emas) = legenda, `sains` (plum-oranye) = sains, tokoh siluet kertas, penanda papan tulis | `src/paper-cut/three/`, `TANGGA` |

- `paper-cut` (SVG) adalah varian ringan paper-cut 3D. Untuk paper-cut: tanpa bayangan pada asset baru (`bayang={false}` / `tanpaBayangan`), judul besar hanya di Hook dan Cta, satu `<Kotak3D>` per scene.
- Dark Chalk: view hanya menggambar isi (papan, filter kapur, caption dari `ShortEdu`); warna dari `KAPUR`.
- Design system "datar, imut, 3 nada" (`design-system/`) hanya untuk gaya Tako dan props lama (`src/props/`).

## Struktur video (wajib)
Buat video hanya lewat skrip (juga saat diminta lewat `/remotion-create`); jangan menulis komposisi di `Root.tsx` atau menyalin video lain:

```bash
npm run video:new -- <NamaPascalCase> "<Judul>" --topic <tubuh|cuaca|ilmu|planet|sejarah|teknologi|air|alam|ai> --tema <dark-chalk|kertas|paper-cut-3d|paper-cut> --voice aldo [--cast <id,id>] [--scenes Hook,Explain1,Explain2,Kunci,Payoff,Cta]
```

```
src/videos/<Nama>/
  README.md            status (centang + tanggal) dan cara render
  script.md            naskah, brief visual, fakta/sumber, caption unggahan dan tag (sumber kebenaran; disetujui Ganjar dulu)
  scenes.ts            META dan BASE_SCENES (id, segment, lines[{who: "narator", text, dur}])
  <Nama>.tsx           <ShortEdu scenes renderers vo tema />
  index.ts             ekspor VIDEO
  voiceover.ts         pilihan suara; voiceover.json, voiceover-files.ts, voiceover/ dibuat otomatis
  views/               satu <SceneId>.tsx per scene + index.ts (RENDERERS)
  props/, assets/      opsional, khusus video ini
```

- Nama folder = id komposisi = `META.id`. Id scene = nama berkas di `views/`: `Hook`, `Explain1..n`, `Kunci`/`Kunci2`, `Payoff`, `Cta`. Kerangka cerita dicatat di `script.md`, bukan lewat id scene.
- **Alur kerja:** `script.md` disetujui → `scenes.ts` → tinjau tempo (prop `animatic: true`) → objek baru dicatat `antre` → `views/` → storyboard disetujui → tinjau di Studio (`safeZone`) → VO (dengan persetujuan) → render. **Caption unggahan dan tag** (IG, TikTok, YouTube Shorts) selalu ditulis di `script.md` tanpa menunggu diminta.
- **Gerak mengikuti kata narator:** picu dengan `at("kata")` dari `SceneProps`, bukan pecahan durasi atau frame tetap. `check-videos` menolak kata yang tidak ada di narasi scene.
- Tanpa hex di `src/videos/<Nama>/`: pakai `useTheme()`, `TOPIC_COLORS`, `KAPUR`, atau `TANGGA`.
- Objek yang bisa dipakai ulang masuk `src/props/<domain>/` (atau `src/dark-chalk/objek/`); komponen penjelas lintas video masuk `src/explainers/`.

## Peta kode
- `src/videos/_shared/`: `ShortEdu` (cangkang), types, timing, voices, voiceover, Animatic, Storyboard.
- `src/explainers/` dan `src/explainers/pola/`: Caption, HookText, EndCard, dll.; pola penjelas. Demo: `ExplainersDemo`.
- `src/dark-chalk/`, `src/paper-cut/` (+ `three/`): pustaka tema (lihat docs/tema.md).
- `src/props/`: objek SVG berkontrak (`PropFrame`), tercatat di `design-system/edumotion-design-system/props/registry.md`, dicek `lint-props`.
- `src/characters/`: Tako, 18 cast (`<CastCharacter id=... />`), stickman Ganjar (`Pembawa`). Tako tidak tampil di video.
- `src/assets/`: backdrops, camera, sfx (`Scene.sfx` di `scenes.ts`), effects. `src/themes/topics.ts`: `TOPIC_COLORS`.
- `src/Root.tsx`: menu Studio per folder (Video, Storyboard, Dark-Chalk, Demo, Lembar). Video didaftarkan lewat `src/videos/index.ts` oleh skrip.

## Kondisi saat ini (per 4 Des 2026)
- **Uji tema air vs bukan air (rencana, belum ada di repo):** enam naskah draf menunggu persetujuan. Air: `GelasBerembun`, `TitikDidihGunung`, `GaramEs`; bukan air: `SendokDingin`, `BayanganSore`, `MagnetKulkas`. Satu variabel (tema), tayang selang-seling, semuanya Dark Chalk, jam tayang belum ditentukan. **Jangan ubah detik 0–6 keenam video.** Rencana disebut di `claude/rencana-uji-tema-air-2026-12-04.md` (belum ada di repo).
- **TeslaEdison (rencana, belum ada di repo; di luar uji):** narasi disetujui; paper-cut 3D dengan tokoh `TeslaKartun`, `EdisonKartun`, `Batchelor` (kecil), tanpa karakter narator; VO Aldo belakangan. Perubahan gabungan: hasilnya tidak bisa dipisahkan ke satu penyebab.
- **Diagnosis (dugaan, sampel kecil):** median retensi TikTok detik 6 sekitar 28% (format baru) lawan sekitar 37% (format lama). Berikutnya: audit detik 0–6, lalu uji satu variabel setelah uji tema air.
- Belum ada: musik latar; pola penjelas versi paper-cut.

## Voice over (ElevenLabs) dan keamanan
- **VO memakai kredit berbayar.** Ikuti skill `edumotion-vo`: tampilkan jumlah baris dan huruf (`node scripts/vo-lines.mjs --video <Nama>`), minta persetujuan Ganjar, baru `node scripts/vo-generate.mjs --video <Nama>`. Jangan pakai `--yes` tanpa izin. Tes suara juga butuh persetujuan.
- **`.env.local` berisi API key: jangan dibaca, dicetak, di-commit, atau disalin.**
- Model bawaan `eleven_v4` (`DEFAULT_MODEL` di `src/videos/_shared/voices.ts`); mengganti model membuat semua audio usang.
- Suara: **Aldo** = narator; Zulfa cadangan; Jefri **usang**; Nilasari belum didengar. Voice id hanya di `voices.ts`.

## Cara bekerja dengan Ganjar
- Bahasa Indonesia, "aku" dan "kamu", nada hangat seperti mentor. Ganjar tech lead frontend (JS/TS): boleh teknis, jelaskan alasan keputusan desain.
- Usulkan arah dulu untuk keputusan besar (gaya visual, posisi akun, struktur); hal kecil kerjakan lalu laporkan.
- Akun berdiri sendiri: jangan menyebut Coderium atau akun pribadi Ganjar di konten.
- Verifikasi sebelum menyatakan selesai: `npm run lint`, dan lihat hasil visual di Studio atau storyboard.
