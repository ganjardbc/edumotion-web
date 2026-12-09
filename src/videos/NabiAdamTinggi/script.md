# Berapa tinggi Nabi Adam sebenarnya?

Topik: sejarah · Tema: dark-chalk · Suara: narator (Aldo) · Tokoh di layar: perbandingan siluet manusia di Hook (permintaan Ganjar), tanpa tokoh di scene lain
Status naskah: **draf revisi** (diperbarui sesuai dokumen proyek terbaru: format Hook → Explain → Kunci → Payoff → Cta, kerangka cerita ABT, riset mendalam, dan caption unggahan) — **menunggu persetujuan Ganjar**.

Jawaban satu kalimat (calon Payoff): Dalam hadis sahih, tinggi Nabi Adam disebut enam puluh hasta, yang perkiraan meternya sekitar dua puluh delapan sampai tiga puluh sembilan meter bergantung ukuran hasta.

## Kerangka cerita

**ABT (And – But – Therefore):** Hook → **And** (dasar dua hadis sahih tentang 60 hasta dan arti hasta, `Explain1`) → **But** (perbedaan ukuran hasta historis dan catatan fosil vs tafsir ulama + alasan follow di detik 20–25, `Explain2–3`) → **Kunci** (angka pasti di teks adalah hasta, bukan meter) → **Therefore** (rentang perkiraan meter dan pembandingnya, `Payoff`) → `Cta`.

Struktur: Hook → Explain1–3 → Kunci → Payoff → Cta. Perkiraan 43 detik (sekitar 118 kata).

| Scene | Narasi (narator) | Dur (dtk) | SFX |
|---|---|---:|---|
| Hook | "Berapa tinggi Nabi Adam sebenarnya?" | 3 | pop |
| Explain1 | "Di hadis Bukhari dan Muslim, tinggi Nabi Adam disebut enam puluh hasta. Satu hasta adalah jarak dari siku sampai ujung jari." | 8 | – |
| Explain2 | "Tapi ukuran hasta berbeda-beda, sekitar empat puluh enam sampai enam puluh lima senti. Jadi enam puluh hasta kira-kira dua puluh delapan sampai tiga puluh sembilan meter." | 8 | – |
| Explain3 | "Di sisi lain, catatan fosil belum menemukan manusia puluhan meter. Ulama seperti Ibnu Hajar menafsirkan tinggi itu menyusut bertahap, atau terjadi di surga. Suka bahas sejarah dan sains seperti ini? Follow dulu, ya." | 8 | – |
| Kunci | "Jadi, yang pasti disebut hadis adalah enam puluh hasta, bukan angka meter." | 5 | – |
| Payoff | "Perkiraannya sekitar dua puluh delapan sampai tiga puluh sembilan meter. Tinggi itu setara gedung sembilan sampai dua belas lantai." | 7 | tada |
| Cta | "Menurutmu, benda apa yang tingginya mendekati itu? Tulis di komentar." | 4 | – |

## Brief visual

Papan hijau Dark Chalk, garis kapur, aksen emas. Hanya Hook yang menampilkan perbandingan siluet kapur (manusia berbusana Arab setinggi 60 hasta vs manusia modern sekarang, sesuai permintaan Ganjar); scene lain memakai diagram, ikon kitab, dan skala ukur. Tag kecil `@dipapantulis` muncul di sudut pada detik 20–25 (`Explain3`).

| Scene | Pola | Judul (≤6 kata, satu kata disorot) | Objek utama | Label (≤3, ≤3 kata) | Kata kunci → aksi |
|---|---|---|---|---|---|
| Hook | visual | Berapa tinggi **Nabi Adam**? | Tiang ukur 60 hasta, siluet manusia berbusana Arab setinggi 60 hasta, dan siluet manusia modern di garis alas | 60 hasta; sekarang | "Berapa" → tiang ukur & siluet 60 hasta muncul; "sebenarnya" → siluet manusia modern & tanda tanya muncul |
| Explain1 | Bandingkan + Sorot | Dua hadis, satu **hasta** | Dua panel kitab (Bukhari 3326 & Muslim 2841) dengan label "60 hasta"; lalu skema lengan siku–ujung jari | Bukhari 3326; Muslim 2841; siku ke jari | "Bukhari" → panel kiri; "Muslim" → panel kanan; "hasta" → skema siku sampai ujung jari muncul |
| Explain2 | Bandingkan | Ukuran hasta **berbeda-beda** | Dua skala hasta berbeda panjang (46 cm vs 65 cm) yang menghasilkan rentang 28–39 meter | 46–65 cm; ≈ 28–39 meter | "berbeda-beda" → dua batang hasta beda panjang muncul; "dua puluh delapan" → rentang meter emas tampil |
| Explain3 | Langkah | Catatan fosil dan **tafsir** | Ikon fosil/tulang dengan tanda silang/belum ditemukan, ikon kitab tafsir Ibnu Hajar (menyusut bertahap / surga), lalu tag `@dipapantulis` | belum ditemukan; tafsir ulama; @dipapantulis | "fosil" → butir 1; "Ibnu Hajar" → butir 2; "Follow" → sorot `@dipapantulis` |
| Kunci | Kunci (layar penuh) | Enam puluh **hasta** | Garis ukur vertikal emas bertanda dengan angka "60" besar dan satuan "hasta" | satuan dalam hadis | "enam puluh hasta" → skala & angka 60 tampil; "bukan angka meter" → sorot satuan hasta |
| Payoff | AngkaBesar | Sekitar **28–39** meter | Garis ukur vertikal di kiri, angka besar "≈ 28–39 m" di kanan, serta siluet gedung 9–12 lantai sebagai pembanding | perkiraan; 9–12 lantai | "dua puluh delapan" → angka besar muncul; "gedung" → siluet gedung bertingkat tergambar |
| Cta | visual | Benda apa yang **mendekati**? | Siluet gedung dan tanda tanya emas besar, ajakan komentar | tulis di komentar | "benda" → gedung & tanda tanya menyala; "komentar" → label ajakan muncul |

## Objek

Menggunakan diagram garis kapur, `Ikon` (`book`), dan siluet kapur langsung di `views/`. Tidak memerlukan penambahan prop baru ke `src/props/` atau registry.

## Fakta dan sumber

| Klaim di narasi | Hasil cek | Sumber |
|---|---|---|
| Tinggi Nabi Adam disebut 60 hasta dalam Sahih al-Bukhari dan Sahih Muslim | Sesuai: Sahih al-Bukhari 3326 dan Sahih Muslim 2841 (riwayat Abu Hurairah) menyebut Allah menciptakan Adam setinggi enam puluh hasta (*sittuna dhira'an*) dan makhluk terus berkurang tingginya setelah itu | [Sahih al-Bukhari 3326](https://sunnah.com/bukhari:3326), [Sahih Muslim 2841](https://sunnah.com/muslim:2841) |
| Satu hasta (*dhira'*) adalah jarak dari siku sampai ujung jari tengah | Sesuai: definisi klasik *dhira'* adalah panjang lengan bawah dari siku hingga ujung jari tengah | [Nujum Institute — Islamic Units of Measurement](https://nujuminstitute.com) (perlu verifikasi tautan primer kitab fikih klasik bila ingin dirujuk langsung) |
| Panjang 1 hasta berbeda-beda (sekitar 46–65 cm), sehingga 60 hasta ≈ 28–39 meter | Sesuai sebagai rentang perkiraan: *dhira'* mazhab Hanafi ~46,4 cm (60 × 0,464 ≈ 27,8 m), standar kerja ~48–50 cm (~29–30 m), *dhira'* Syafi'i/Hanbali ~61,8 cm (~37,1 m), dan *dhira' al-hashimi* ~61–65 cm (~36,6–39 m) | [IslamQA — Dhirā' / Hashimi cubit](https://islamqa.info), [Nujum Institute](https://nujuminstitute.com) |
| Catatan fosil belum menemukan manusia setinggi puluhan meter | Sesuai: catatan fosil hominin (Smithsonian Human Origins, *Nature*) menunjukkan tinggi manusia modern (*Homo sapiens*) berkisar di skala ~1–2 meter; tidak ada bukti fosil manusia setinggi puluhan meter | [Smithsonian Human Origins](https://humanorigins.si.edu/evidence/human-fossils) |
| Ibnu Hajar al-Asqalani menafsirkan penurunan tinggi terjadi bertahap hingga umat ini (dan sebagian ulama membahas konteks surga vs bumi) | Sesuai: dalam *Fath al-Bari* syarah Sahih al-Bukhari, Ibnu Hajar menjelaskan frasa *fa lam yazal al-khalq yanqusu* berarti tiap generasi menyusut bertahap hingga stabil pada umat Nabi Muhammad; konteks ukuran di surga juga dibahas dalam literatur syarah hadis | [IslamQA — Penjelasan Fath al-Bari Ibnu Hajar](https://islamqa.info) |
| 28–39 meter setara gedung 9–12 lantai | Sesuai sebagai perkiraan (asumsi ~3–3,3 m per lantai bangunan umum) | Perhitungan standar arsitektur (~3 m/lantai) |

## Caption unggahan dan tag

Untuk Instagram, TikTok, dan YouTube Shorts (bukan caption di layar). Handle akun `@dipapantulis`.

**Caption (Instagram dan TikTok)**
```
Berapa tinggi Nabi Adam sebenarnya? 📏

Di hadis Bukhari dan Muslim, tinggi Nabi Adam disebut enam puluh hasta. Satu hasta adalah jarak dari siku sampai ujung jari. Karena ukuran hasta berbeda-beda—sekitar empat puluh enam sampai enam puluh lima senti—enam puluh hasta kira-kira dua puluh delapan sampai tiga puluh sembilan meter, setara gedung sembilan sampai dua belas lantai.

Di sisi lain, catatan fosil belum menemukan manusia puluhan meter, dan ulama seperti Ibnu Hajar menafsirkan tinggi itu menyusut bertahap atau terjadi di surga.

Menurutmu, benda apa yang tingginya mendekati itu? Tulis di komentar 👇

Follow @dipapantulis, 1 pertanyaan 1 animasi tiap hari ✏️
```

**Tag**
`#nabiadam #sejarahislam #hadis #faktaunik #animasiedukasi #sainsdansejarah #ukuran #hasta #tahukahkamu #dipapantulis`

**Judul YouTube Shorts:** Berapa tinggi Nabi Adam sebenarnya? #shorts
**Tag YouTube (kolom tag):** berapa tinggi nabi adam, tinggi nabi adam 60 hasta, arti hasta, hadis bukhari 3326, fath al bari ibnu hajar, fakta unik, animasi edukasi

Catatan: TikTok: aktifkan label konten AI (VO ElevenLabs). Caption hanya mengulang isi narasi dan tabel fakta. Jawaban Cta tidak dibocorkan.
