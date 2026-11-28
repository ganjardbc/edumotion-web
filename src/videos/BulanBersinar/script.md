# Kenapa Bulan Bersinar?

Topik: planet · Tema: paper-cut (SVG) · Suara: narator (aldo) · Karakter di layar: tanpa karakter
Status naskah: disetujui Ganjar, 28 November 2026 (revisi ABT, beat, alasan follow). VO Aldo dibuat 28 Nov 2026 (durasi ≈ 36 dtk).

Struktur: Hook (satu pertanyaan 5W1H) → Penjelasan (ABT) → Payoff → Cta. Pertanyaan Hook: "Kenapa Bulan bersinar?"
Kerangka cerita: **ABT** (sains dan mitos). And = Bulan tampak seperti lampu raksasa (Explain1). But = ternyata tidak punya cahaya sendiri, hanya memantulkan sedikit (Explain2–3). Therefore = langit gelap membuat sedikit cahaya itu terlihat terang (Payoff).
Alasan follow: "Follow untuk fakta langit berikutnya." Kalimat terakhir Explain3, sekitar detik 20–25; tag `@dipapantulis` muncul di sudut kiri atas pada beat itu.
Yang diubah dari draf sebelumnya (untuk pembacaan hasil): kerangka ABT, beat 1,5–3 detik, alasan follow, angka 12 → 11.

## Naskah

| Scene | Narasi (narator) | Dur (dtk) | SFX |
|---|---|---:|---|
| Hook | Kenapa Bulan bersinar? | 2,5 | – |
| Explain1 | Tiap malam, Bulan tampak seperti lampu raksasa di langit. | 4,4 | – |
| Explain2 | Tapi sebenarnya, Bulan tidak punya cahaya sendiri. Ia hanya memantulkan cahaya Matahari. | 6,6 | – |
| Explain3 | Permukaannya abu-abu gelap. Dari seratus bagian cahaya, hanya sekitar sebelas yang dipantulkan. Follow untuk fakta langit berikutnya. | 9,9 | – |
| Payoff | Karena langit malam gelap, sedikit cahaya itu terlihat terang. Dari Bulan, cahayanya sampai ke matamu dalam sedikit lebih dari satu detik. | 10 | – |
| Cta | Menurutmu, kenapa bentuk Bulan berubah-ubah? Tulis di komentar. | 5 | – |

Total perkiraan ≈ 38 dtk (estimasi; durasi asli mengikuti VO).

## Brief visual

Tema paper-cut (SVG), tangga `malam`. Tanpa pola penjelas (belum ada versi kertas), tanpa label teks. Tiap scene dibagi beat 1,5–3 dtk: kamera mendorong dari awal lagi, lampu padam sebentar di awal beat (`Beat`, `pakaiBeat` di `assets/kit.tsx`). Awal beat dipicu `at("kata")`.

| Scene | Pola | Beat → objek utama | Kata kunci (awal beat) |
|---|---|---|---|
| Hook | visual | Bulan purnama terbit di balik gunung kertas | – |
| Explain1 | visual | 1 desa berjendela terang di bawah Bulan kecil → 2 Bulan besar di samping lampu jalan, keduanya berpijar | (awal) → "lampu" |
| Explain2 | visual | 1 pijar Bulan meredup → 2 Bulan gelap, cincin cahaya dicoret → 3 Matahari masuk dari kiri → 4 sinar sampai, sisi Bulan menyala | (awal) → "tidak" → "Ia" → "memantulkan" |
| Explain3 | visual | 1 Bulan abu-abu gelap berkawah → 2 kisi 10×10 muncul → 3 11 kotak menyala berurutan → 4 kisi berpijar → 5 Bulan sabit + tag `@dipapantulis` | (awal) → "seratus" → "sebelas" → "dipantulkan" → "Follow" |
| Payoff | visual | 1 langit gelap, Bulan padam → 2 Bulan menyala redup → 3 berpijar penuh → 4 Bumi muncul, cahaya berjalan → 5 cahaya tiba, jendela menyala | (awal) → "sedikit" → "terang" → "Dari" → "matamu" |
| Cta | visual | 1 Bulan purnama sendirian → 2 empat fase muncul berurutan di dalam pil | (awal) → "berubah-ubah" |

Catatan: Bulan "abu-abu gelap" digambar dengan `T.jauh` (biru-abu) karena warna dibatasi tangga `malam`; tidak menambah hex baru.

## Aturan naskah
- Hook selalu satu pertanyaan 5W1H yang dijawab langsung di Penjelasan; tidak menyebut tebakan keliru (ABT dimulai dari hal yang tampak, bukan tebakan).
- Semua kalimat dibawakan narator. Tokoh di layar tidak ditambahkan kecuali diminta.
- Kalimat pendek, satu gagasan per kalimat, kata sehari-hari; istilah ilmiah langsung dijelaskan.
- SFX paling banyak satu per scene dan empat per video.

## Objek yang dibutuhkan
Tidak ada prop bersama baru; bentuk Bulan, Matahari, Bumi, desa, dan lampu jalan adalah ilustrasi khusus video di `assets/kit.tsx` dan `views/`.

## Fakta dan sumber
Dicek 28 Nov 2026 langsung ke halaman NASA.

| Klaim | Sumber |
|---|---|
| Bulan tidak punya cahaya sendiri, memantulkan cahaya Matahari | [NASA Science, "Moon"](https://science.nasa.gov/moon/facts/) |
| Bulan memantulkan sekitar 11% cahaya yang diterimanya (albedo Bond 0,11; albedo geometris 0,12) | [NASA Moon Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html). Sumber sekunder memberi angka lain (7%, 12%), jadi narasi memakai angka NASA dan kata "sekitar" |
| Cahaya dari Bulan sampai ke Bumi dalam sedikit lebih dari satu detik | Sumbu semi-mayor orbit Bulan 384.400 km (NASA Moon Fact Sheet) ÷ kecepatan cahaya 299.792 km/dtk ≈ 1,28 dtk (perhitungan sendiri) |
| Langit malam gelap membuat sedikit cahaya itu tampak terang | Penjelasan kontras; tidak ada angka, tidak perlu sumber khusus. Dasar fisiknya: kecerahan dinilai relatif terhadap latar |

## Caption unggahan dan tag

**Caption (Instagram dan TikTok)**
```
Kenapa Bulan bersinar? 🌕

Bulan tidak punya cahaya sendiri. Ia memantulkan cahaya Matahari, dan hanya sekitar 11% yang dipantulkan. Karena langit malam gelap, cahaya yang sedikit itu tetap terlihat terang. Dari Bulan, cahayanya sampai ke Bumi dalam sedikit lebih dari satu detik.

Menurutmu, kenapa bentuk Bulan berubah-ubah? Tulis di komentar 👇

Follow @dipapantulis, 1 pertanyaan 1 animasi tiap hari ✏️

Sumber: NASA Moon Fact Sheet (albedo Bond 0,11).
```

**Tag:** #bulan #cahayabulan #antariksa #astronomi #sains #faktaunik #animasiedukasi #belajarsains #tahukahkamu #dipapantulis

**Judul YouTube Shorts:** Kenapa Bulan bersinar? #shorts
**Tag YouTube (kolom tag):** Bulan, cahaya Bulan, albedo, antariksa, astronomi, sains, fakta unik

Catatan: TikTok: aktifkan label konten AI (VO ElevenLabs). Sematkan pertanyaan Cta sebagai komentar. Jawaban Cta (fase Bulan) tidak dibocorkan.
