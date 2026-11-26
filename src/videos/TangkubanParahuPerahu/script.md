# Kenapa gunung ini terbalik?

Topik: alam · Suara: narator (Aldo) · Tokoh di layar: tidak ada (semua visual gambar kapur beranimasi)
Tema visual: **Dark Chalk Storytelling**. Status naskah: draf, menunggu persetujuan Ganjar (24 Nov 2026). Fakta dicek 24 Nov 2026.

Jawaban satu kalimat (calon Payoff): Tangkuban Parahu lahir dari letusan besar Gunung Sunda Purba, dan gunung itu masih hidup sampai sekarang.

Struktur: Hook → Explain1–4 → Kunci → Payoff → Cta. Perkiraan 55 detik (sekitar 120 kata). Hook alternatif: "Apakah gunung ini masih hidup?" (Hook awal "Kenapa gunung ini disebut perahu terbalik?" diganti Ganjar, 24 Nov 2026). Catatan teknis: scene Kunci ditambah manual di `scenes.ts` setelah naskah disetujui (`video:new` belum menerima `Kunci`).

## Naskah

| Scene | Narasi (narator) | Dur (dtk) | SFX |
|---|---|---|---|
| Hook | "Dari mana asal Tangkuban Parahu?" | 3 | pop |
| Explain1 | "Menurut legenda, Sangkuriang menendang perahunya. Perahu itu jatuh tertelungkup dan menjadi gunung." | 8 | – |
| Explain2 | "Menurut sains, dulu ada Gunung Sunda Purba. Puluhan ribu tahun lalu, gunung itu meletus besar dan runtuh." | 9 | – |
| Explain3 | "Dari sisi kaldera yang runtuh itu, Tangkuban Parahu tumbuh. Gunung ini meletus sedikitnya tiga puluh kali dalam empat puluh ribu tahun." | 11 | – |
| Explain4 | "Letusan Gunung Sunda diduga membendung Sungai Citarum. Airnya menggenang menjadi Danau Bandung Purba." | 8 | – |
| Kunci | "Letusan terakhirnya terjadi tahun dua ribu sembilan belas." | 4 | – |
| Payoff | "Jadi gunung ini lahir dari letusan, dan masih hidup sampai sekarang." | 5 | tada |
| Cta | "Menurutmu, legenda di daerahmu menyimpan peristiwa apa? Tulis di komentar." | 6 | – |

## Brief visual

| Scene | Pola | Judul (≤6 kata, satu kata disorot) | Objek utama | Label | Karakter | Kata kunci → aksi |
|---|---|---|---|---|---|---|
| Hook | visual | Dari mana **asal** Tangkuban Parahu? | Foto gunung ditempel di papan, tanda tanya emas di sampingnya | – | – | foto muncul di awal; "asal" → tanda tanya |
| Explain1 | Bandingkan | **Legenda** vs sains | Kolom legenda: perahu ditendang jatuh tertelungkup (kolom sains masih kosong) | legenda; Sangkuriang | – | "menendang" → perahu melayang; "tertelungkup" → jatuh terbalik; "gunung" → jadi bukit |
| Explain2 | SebabAkibat | Gunung Sunda **runtuh** | Sebab: gunung tinggi meletus (`GunungApi`, awan abu); akibat: puncak runtuh menjadi cekungan lebar | Gunung Sunda; kaldera | – | "meletus" → sebab; "runtuh" → akibat |
| Explain3 | Sorot | Gunung baru di **kaldera** | Cekungan besar, gunung kecil tumbuh di tepinya, penanda ke gunung baru | Tangkuban Parahu; kaldera; tiga puluh kali | – | "tumbuh" → gunung muncul; "tiga puluh" → hitungan letusan kecil muncul |
| Explain4 | SebabAkibat | Letusan **membendung** sungai | Sebab: material letusan menutup sungai; akibat: air naik jadi danau luas | Citarum; Danau Bandung Purba | – | "membendung" → sebab; "menggenang" → air naik |
| Kunci | Kunci | Terakhir meletus **2019** | `GunungApi` besar dengan asap kapur mengepul, angka 2019 | Tangkuban Parahu | – | "dua ribu sembilan belas" → angka muncul; asap mengepul; warna latar merah tua |
| Payoff | Langkah | Lahir dari **letusan** | 3 butir: Gunung Sunda meletus; kaldera runtuh; Tangkuban Parahu tumbuh | meletus; runtuh; tumbuh | – | "lahir" / "letusan" / "hidup" → butir 1/2/3 |
| Cta | visual | Legenda **daerahmu**? | Gulungan cerita kapur terbuka, tanda tanya | tulis di komentar | – | "legenda" → gulungan terbuka; "komentar" → ajakan |

Kunci: kalimat "Letusan terakhirnya terjadi tahun dua ribu sembilan belas." · judul: Terakhir meletus **2019** · gambar besar: gunung berasap · keterangan: sudah meletus berkali-kali · warna latar: merah.

## Objek yang dibutuhkan
Sudah ada: `GunungApi`, `BumiLava`, `PenampangTanah`, `Awan`, `Gulungan`, `Angka`. Baru dan berstatus `antre`: `PerahuTerbalik` (siluet perahu terbalik yang bisa berubah jadi gunung), penampang kaldera dan danau purba.

## Fakta dan sumber (dicek 24 Nov 2026 lewat pencarian web dan baca Wikipedia)
| Klaim di narasi | Hasil cek | Sumber |
|---|---|---|
| "Tangkuban Parahu" berarti perahu terbalik | Sesuai: "tangkuban" = terbalik, "parahu" = perahu (Sunda). Tanpa kutipan di Wikipedia; sumber populer (detik, Suara) sama. | [Wikipedia: Tangkuban Perahu](https://en.wikipedia.org/wiki/Tangkuban_Perahu), [Suara.com](https://www.suara.com/lifestyle/2020/12/19/142839/gunung-tangkuban-perahu-legenda-sangkuriang-dan-wisatanya) |
| Legenda: Sangkuriang menendang perahunya hingga tertelungkup jadi gunung | Sesuai dengan versi umum legenda. | [Suara.com](https://www.suara.com/lifestyle/2020/12/19/142839/gunung-tangkuban-perahu-legenda-sangkuriang-dan-wisatanya) |
| Gunung Sunda Purba meletus besar dan runtuh puluhan ribu tahun lalu | Sesuai tetapi **tahun bercabang**: erupsi kedua sekitar 55.000 tahun lalu (Dam 1994), erupsi lebih awal sekitar 105.000 tahun lalu (Wikipedia: Sangkuriang), ada pula taksiran 11.000 tahun lalu (van Bemmelen 1935). Narasi hanya "puluhan ribu tahun". Dua letusan besar disebut, jadi "meletus besar" tidak menyebut jumlahnya. | [Wikipedia: Mount Sunda](https://en.wikipedia.org/wiki/Mount_Sunda), [Wikipedia: Lake Bandung](https://en.wikipedia.org/wiki/Lake_Bandung) |
| Tangkuban Parahu tumbuh dari sisi kaldera Gunung Sunda | Sesuai: gunung ini sisa dari runtuhnya Gunung Sunda dan tumbuh di dalam kaldera. | [Wikipedia: Tangkuban Perahu](https://en.wikipedia.org/wiki/Tangkuban_Perahu), [ResearchGate: Geomorphologic development of the Sunda volcanic complex](https://www.researchgate.net/publication/292106109_Geomorphologic_development_of_the_Sunda_volcanic_complex_west_Java_Indonesia) |
| Meletus sedikitnya 30 kali dalam 40 ribu tahun | Sesuai: "sedikitnya 30 kali dalam 40.750 tahun terakhir" (Kartadinata, Okuno, Nakamura & Kobayashi, *Journal of Geography*, 2001/2002; tahun terbit bercabang di Wikipedia). Dibulatkan jadi "empat puluh ribu". | Wikipedia: Tangkuban Perahu (rujukan Kartadinata dkk.) |
| Letusan Sunda diduga membendung Citarum jadi danau purba | Sesuai sebagai **dugaan**: van Bemmelen (1935), Dam (1994). Kata "diduga" wajib dipertahankan. Umur danau juga bercabang (±126.000–16.000 tahun lalu menurut sumber berbeda), jadi tidak ada angka. | Wikipedia: Lake Bandung, [detikJabar](https://www.detik.com/jabar/budaya/d-6243519/riwayat-gunung-sunda-purba-letusannya-lahirkan-cekungan-bandung) |
| Letusan terakhir tahun 2019 | Sesuai: 26 Juli 2019 (Smithsonian GVP). Dikonfirmasi laporan PVMBG di halaman GVP (letusan freatik kecil, kawah Ratu, 26 Juli 2019). Narasi cukup menyebut tahun. | Wikipedia: Tangkuban Perahu (rujukan [GVP](https://volcano.si.edu/volcano.cfm?vn=263090)) |

Sengaja tidak dipakai: klaim bahwa legenda Sangkuriang "cocok dengan" geologi sebagai fakta (hanya hipotesis, bertumpu pada satu buku Koesoemadinata/ITB dan satu artikel detik); angka tahun letusan Sunda dan umur danau (tidak sepakat antar sumber); jarak dari Lembang (tidak ada di sumber); tinggi gunung 2.084 m (bisa dipakai di video lain).

## Caption unggahan dan tag

Untuk Instagram, TikTok, dan YouTube Shorts (bukan caption di layar). Handle akun `@dipapantulis`.

**Caption (Instagram dan TikTok)**
```
Dari mana asal Tangkuban Parahu? 🌋

Menurut legenda, Sangkuriang menendang perahunya hingga tertelungkup dan menjadi gunung. Menurut sains, Tangkuban Parahu tumbuh dari kaldera Gunung Sunda Purba yang meletus besar dan runtuh puluhan ribu tahun lalu. Gunung ini meletus sedikitnya tiga puluh kali dalam sekitar empat puluh ribu tahun, dan terakhir pada tahun 2019.

Menurutmu, legenda di daerahmu menyimpan peristiwa apa? Tulis di komentar 👇

Follow @dipapantulis, 1 pertanyaan 1 animasi tiap Selasa, Kamis & Sabtu ✏️
```

**Tag**
`#tangkubanparahu #lembang #bandung #sangkuriang #gunungapi #legenda #faktaunik #animasiedukasi #tahukahkamu #dipapantulis`

**Judul YouTube Shorts:** Dari Mana Asal Tangkuban Parahu? #shorts
**Tag YouTube (kolom tag):** tangkuban parahu, legenda sangkuriang, gunung sunda purba, danau bandung purba, gunung api indonesia, fakta unik, animasi edukasi

Catatan: TikTok: aktifkan label konten AI (VO ElevenLabs). Caption hanya memuat isi narasi dan tabel fakta; kecocokan legenda dengan geologi sengaja tidak diklaim. Jawaban Cta tidak dibocorkan.

## Sumber foto
- `public/TangkubanParahuPerahu/kawah.webp` (1200x900): Tangkuban Perahu Java72.jpg. Sumber: https://commons.wikimedia.org/wiki/File:Tangkuban_Perahu_Java72.jpg. Lisensi: CC BY-SA 4.0. Pembuat: Arabsalam. Diambil 2026-11-24.
- `public/TangkubanParahuPerahu/gunung.webp` (614x461): foto Tangkuban Parahu dari kejauhan, kiriman Ganjar (24 Nov 2026). Sumber: https://www.kompasiana.com/shalzajkmp31/6169102806310e61535a2ae2/legenda-gunung-tangkuban-parahu. Lisensi: hak cipta belum dicek (Kompasiana, tulisan pengguna). Hak cipta belum dicek.
