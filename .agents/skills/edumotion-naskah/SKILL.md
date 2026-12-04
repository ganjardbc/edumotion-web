---
name: edumotion-naskah
description: Wajib dipakai saat menulis, merevisi, atau menilai naskah video edumotion (script.md dan baris VO di scenes.ts), termasuk saat diminta "buat naskah", "tulis script", "sederhanakan bahasanya", atau "ide video baru". Menjamin naskah berkonsep narator, berbahasa Indonesia sederhana, dan bersumber.
version: 1.0.0
---

Naskah adalah sumber kebenaran video. Kode (`scenes.ts`, `views/`) mengikuti naskah, bukan sebaliknya.
Aturan konsep ada di `CLAUDE.md` bagian "Format video"; skill ini menjelaskan cara menulisnya.

## Urutan kerja
0. **Tema dan karakter.** Tidak ada tema bawaan (sejak 4 Des 2026): Ganjar memilih per video antara Dark Chalk, kertas berpetak, atau paper-cut 3D. Bila belum disebut, tanyakan dulu; jangan berasumsi. Karakter di layar bukan bawaan: tulis brief tanpa tokoh kecuali Ganjar memintanya.
0b. **Kerangka cerita.** Pilih satu menurut jenis topik (tabel "Kerangka cerita" di bawah), sebutkan di `script.md`, dan usulkan ke Ganjar bersama naskah.
1. **Satu pertanyaan sehari-hari.** Tulis dulu satu kalimat jawaban (calon Payoff). Bila jawabannya butuh lebih dari satu kalimat pendek, topiknya terlalu lebar; persempit.
2. **Kumpulkan fakta dan sumber dulu**, baru menulis. Tiap klaim angka atau sebab-akibat harus punya sumber di bagian "Fakta dan sumber". Yang belum bersumber ditandai "belum terverifikasi", jangan disamarkan.
3. **Tulis `script.md`** mengikuti templat (tabel: Scene, Narasi, Dur, Visual dan aksi, SFX).
4. **Baca keras-keras dalam hati.** Kalimat yang membuat tersandung dipecah atau diganti.
5. **Berhenti dan minta persetujuan Ganjar.** Jangan mengisi `scenes.ts` atau `views/` sebelum naskah disetujui. Setelah disetujui, salin narasi ke `scenes.ts` apa adanya.

## Struktur (30–60 detik, sekitar 110–150 kata)
| Scene | Isi | Panjang |
|---|---|---|
| Hook | Satu pertanyaan 5W1H (kenapa, bagaimana, apa, siapa, kapan, di mana), paling banyak 6 kata, muncul di 3 detik pertama. Teks hook di layar = narasi = caption. | 2–5 dtk |
| Explain1..n | Penjelasan yang langsung menjawab Hook. Satu gagasan per scene, 2–4 scene. Urut dari sebab ke akibat. | 5–10 dtk tiap scene |
| Kunci (opsional) | Poin terpenting, layar penuh. Paling banyak 2 per video. | 3–6 dtk |
| Payoff | Jawaban dalam satu sampai dua kalimat, diawali "Jadi …". | 5–7 dtk |
| Cta | Satu pertanyaan lanjutan untuk komentar. Tidak menyatakan fakta baru. | 3–4 dtk |

Format baru sejak 13 Nov 2026: tanpa tebakan keliru dan tanpa Setup/Twist (keduanya hanya di enam video lama). Satu ide per video, satu narator (Aldo) di luar layar, kalimat sekitar 12 kata, kata sehari-hari, menyapa "kamu".

## Kerangka cerita (storytelling, disepakati 27–28 Nov 2026)
Aturan dan alasannya ada di `CLAUDE.md` bagian "Metodologi cerita"; ini cara menulisnya.
| Jenis topik | Kerangka | Urutan narasi |
|---|---|---|
| Sains atau mitos ("apa benar…?") | **ABT** | Hook → yang dipercaya orang (dan) → "Tapi" fakta berbeda → "Karena itu" penjelasan → Payoff |
| Tokoh, sejarah, legenda | **Story Spine** | Hook → Dahulu → Setiap hari → Sampai suatu hari → Karena itu (×2) → Akhirnya → Sejak itu |
| Fenomena yang bisa dialami | **Pengandaian** | Hook → "Bayangkan kamu…" → kejadian → "apa benar?" → jawaban |
| Legenda yang punya penjelasan alam | **Legenda vs sains** | Hook → legenda singkat ("konon") → "Tapi" → penjelasan sains (±60% durasi) → Payoff menyandingkan keduanya |
- **Hook di depan, kerangka sesudahnya**: kata "Dahulu" atau "Bayangkan" tidak boleh menjadi kalimat pertama.
- **Payoff cerita** boleh tidak diawali "Jadi"; pada legenda vs sains, pakai dua kalimat sejajar ("Menurut legenda, … Menurut sains, …").
- **Alasan follow di detik 20–25**: satu kalimat pendek yang menjanjikan lanjutan atau seri; pasang tag `@dipapantulis` kecil di sudut. Cta berupa pertanyaan tentang penonton ("Dongeng, atau ingatan?") ditambah "Follow untuk …".
- **Kejujuran:** legenda diawali "konon", detail gelap dibuang (inti alur yang diminta Ganjar boleh disebut singkat, tanpa gambaran eksplisit); klaim yang belum pasti ditulis "diduga"; setiap angka dan klaim bersumber, dan sumber yang bertentangan ditulis sebagai perbedaan; tafsiran ("ingatan leluhur") hanya sebagai pertanyaan; skenario pengandaian tidak menambah fakta yang tidak ada di sumber.
- **Sumber sekunder** (artikel, Wikipedia) dicek ke makalah atau lembaga aslinya sebelum produksi; sisanya "belum terverifikasi".
- Tulis bagian "Kerangka cerita" di `script.md` (nama kerangka + satu baris pemetaan scene ke tahap cerita) dan catat di `README.md` video apa yang berbeda dari video sebelumnya, supaya hasil retensi bisa dibandingkan.

## Suara dan bahasa
- Semua kalimat dibawakan **narator**. Tokoh di layar tidak ditambahkan kecuali diminta; bila ada (pembawa stickman Ganjar, cast), mereka tidak berbicara dan reaksinya ditulis di brief visual.
- Narator menyapa penonton dengan "kamu". Tidak memakai "aku", "gue", "lo".
- Kalimat pendek: sekitar 12 kata, paling banyak 15. Satu gagasan per kalimat.
- Kata sehari-hari yang baku tetapi tidak kaku: "tidak" (bukan "nggak"), "seperti" (bukan "kayak"), "kok" dan "ternyata" boleh.
- Istilah ilmiah hanya bila penonton perlu mengenalnya, dan langsung dijelaskan: "mitokondria, yaitu pabrik energi kecil di dalam sel". Paling banyak satu istilah baru per scene.
- Ganti kata berat dengan kata kerja sederhana: dihamburkan → disebarkan, berkoalesensi → bergabung, menempuh lintasan → melewati.
- Angka dibulatkan dan diberi pembanding: "seperti seratus gajah". Angka ditulis dengan huruf di narasi supaya TTS membacanya benar.
- Subjek diulang, jangan bergantung pada kata ganti yang jauh ("Cahaya biru …" bukan "Ia …" tiga kalimat kemudian).
- Tanpa lelucon yang memutus penjelasan, tanpa kalimat pengisi ("Nah, jadi begini ya").

## Brief visual (wajib, disetujui bersama naskah)
Visual yang tidak nyambung biasanya berasal dari brief yang kabur. Isi tabel "Brief visual" di `script.md` per scene:
- **Pola:** `visual` (gambar atau objek beranimasi, bawaan) untuk Hook, Twist, Payoff, Cta; `karakter` hanya bila Ganjar meminta tokoh; untuk Setup dan Explain pilih satu pola per gagasan:
  `Bandingkan` (dua hal, A vs B), `Langkah` (urutan atau daftar alasan, 2–4 butir), `SebabAkibat` (satu sebab, satu akibat),
  `Sorot` (satu objek, bagian-bagiannya ditunjuk), `AngkaBesar` (satu angka mengejutkan). Paling banyak dua pola (dua fase) per scene.
- **Tema Paper-cut 3D (dipilih Ganjar per video; seri Legenda vs Sains: tangga `hutan` hijau-emas = legenda, `sains` plum-oranye = sains):** judul strip (`Judul3D`) hanya untuk Hook (penuh di frame 1) dan Cta; kolom Judul untuk Explain, Kunci, dan Payoff diisi "–" (cukup caption atau teks keterangan kecil). pola penjelas versi kertas belum ada, jadi kolom Pola diisi `visual` atau deskripsi adegan (lapis, `Lembar`, `gunung`, `Pijar`, `Judul3D`). Brief menuliskan tangga warna per scene (`malam`/`senja`/`salju`), lapis dari belakang ke depan, gerak (`nyala`, `dolly`, `sumber`, geser) dan kata kunci → aksi. Objek yang belum ada ditandai `antre`; teks di dalam gambar hanya lewat `Judul3D` atau teks kapur. Aturan teknisnya di `docs/tema.md` bagian "Paper-cut 3D".
- **Tema Dark Chalk:** pola yang sama berlaku (varian kapur di `src/dark-chalk/pola`: `SebabAkibat`, `Koreksi`, `Sorot`, `Bandingkan`, `Langkah`, `Kunci`). Video boleh tanpa tokoh sama sekali; Hook, Twist, Payoff, dan Cta lalu ditulis sebagai gambar (objek, perbandingan, kartu koreksi), bukan reaksi pembawa. Brief tetap memakai kolom Pola, Objek utama, Label, dan Kata kunci → aksi.
- **Penanda `Sorot`:** garis penunjuk dari `dari` ke `ke`; label otomatis di belakang pangkal garis. Di brief, tulis posisi label agar tidak dilewati garis atau gambar lain.
- **Judul:** paling banyak 6 kata, menyatakan inti scene (bukan topik umum), satu kata disorot.
- **Objek utama:** dari registry. Bila belum ada, tulis `antre` dan sebutkan acuan gambar (tautan atau berkas). Pilih objek yang
  terbaca di ukuran kecil; konsep abstrak lebih baik dijelaskan dengan `Bandingkan` atau `Langkah` daripada digambar rumit.
- **Label:** paling banyak 3, tiap label paling banyak 3 kata. Label menamai, bukan mengulang kalimat narasi.
- **Kata kunci → aksi:** kata di narasi yang memicu tiap kemunculan ("lebih kuat → sorot Ungu"). Tiap objek muncul tepat saat disebut.
- **Uji nyambung:** baca narasi scene sambil membayangkan layar. Bila ada kalimat tanpa visual, atau visual tanpa kalimat, ubah salah satunya.
- **Kunci:** pilih paling banyak 2 poin terpenting video untuk frame layar penuh tanpa karakter (scene `Kunci` tersendiri), biasanya kalimat "Itu sebabnya …" atau inti Payoff. Pisahkan kalimat kuncinya menjadi baris tersendiri di naskah, lalu tulis judul (≤6 kata, satu kata disorot), gambar besar (nama prop + apa yang beranimasi, mis. Termometer naik), keterangan pendek, dan warna latar bila perlu (mis. merah untuk panas).
- **Pembawa (hanya bila Ganjar meminta tokoh):** untuk scene `karakter`, tulis ekspresi + gestur stickman yang sesuai makna kalimat (mis. kaget + menyerah di Twist, senang + tunjuk saat jawaban muncul). Variasikan antar scene.
- Latar kertas berpetak; SFX paling banyak satu per scene dan empat per video, hanya di Hook, Twist, Payoff, atau satu momen tematik.

## Caption unggahan dan tag (wajib, tiap video)
Setiap `script.md` punya bagian "Caption unggahan dan tag" (templat sudah ada di `video:new`). Tulis langsung bersama naskah, jangan menunggu diminta; contoh terbaru: `src/videos/PesawatTerbang/script.md`.
- **Caption (Instagram dan TikTok):** baris pertama = pertanyaan Hook + satu emoji; lalu jawaban 2–4 kalimat yang hanya mengulang isi narasi dan tabel fakta (angka dibulatkan dengan "sekitar"); lalu pertanyaan Cta dengan ajakan "Tulis di komentar 👇"; penutup tetap: `Follow @dipapantulis, 1 pertanyaan 1 animasi tiap hari ✏️`.
- **Tag:** sekitar 10 tagar (topik, kata kunci, `#faktaunik #animasiedukasi #belajarsains #tahukahkamu #dipapantulis`).
- **YouTube Shorts:** judul = pertanyaan Hook + ` #shorts`; kolom tag 6–8 kata kunci dipisah koma.
- Catatan di bawahnya: pengingat label konten AI TikTok (VO ElevenLabs), klaim yang sengaja tidak dipakai, dan bahwa jawaban Cta tidak dibocorkan.
- Akun berdiri sendiri: tanpa nama Coderium, @ganjar_hadiatna, atau nama pribadi. Caption tidak memuat fakta yang belum bersumber; bila naskah berubah, ubah caption juga.

## Daftar periksa sebelum minta persetujuan
- [ ] Jawaban video bisa diucapkan dalam satu kalimat.
- [ ] Kerangka cerita dipilih dan dicatat; Hook mendahului kerangka; ada alasan follow di detik 20–25.
- [ ] Legenda diawali "konon"; klaim belum pasti ditulis "diduga"; setiap angka dan klaim bersumber; sumber yang bertentangan ditulis sebagai perbedaan.
- [ ] Tiap scene Explain hanya memuat satu gagasan.
- [ ] Tidak ada kalimat lebih dari 15 kata.
- [ ] Tiap istilah baru dijelaskan di kalimat yang sama.
- [ ] Tiap klaim punya sumber, atau ditandai belum terverifikasi.
- [ ] Narasi tidak mengklaim lebih dari yang didukung sumber ("sebagian", "kira-kira" bila memang begitu).
- [ ] Cta tidak membocorkan jawaban video berikutnya.
- [ ] Tiap scene punya brief visual lengkap; tiap kata kunci ada di narasi scene-nya.
- [ ] Tidak ada kalimat narasi tanpa visual, dan tidak ada visual tanpa kalimat.
- [ ] Bagian "Caption unggahan dan tag" terisi (caption, tag, judul dan tag YouTube) dan hanya memuat klaim yang ada di tabel fakta.

Untuk ejaan dan tata bahasa, pakai skill `bahasa-indonesia` bila tersedia.
