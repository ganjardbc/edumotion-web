# Kenapa Lembang dingin?

Topik: alam · Suara: narator (Aldo) · Tokoh di layar: tidak ada (semua visual gambar kapur beranimasi)
Tema visual: **Dark Chalk Storytelling**. Status naskah: draf, menunggu persetujuan Ganjar (24 Nov 2026). Fakta dicek 24 Nov 2026.

Jawaban satu kalimat (calon Payoff): Lembang lebih sejuk karena letaknya jauh lebih tinggi dari Bandung, dan makin tinggi udara makin dingin.

Struktur: Hook → Explain1–2 → Kunci → Payoff → Cta. Perkiraan 33 detik (sekitar 70 kata). Catatan teknis: `video:new` belum menerima `Kunci`, jadi scene Kunci ditambah manual di `scenes.ts` setelah naskah disetujui.

## Naskah

| Scene | Narasi (narator) | Dur (dtk) | SFX |
|---|---|---|---|
| Hook | "Kenapa Lembang dingin?" | 3 | pop |
| Explain1 | "Lembang berada lebih dari seribu tiga ratus meter di atas laut. Pusat Bandung kurang dari delapan ratus meter." | 8 | – |
| Explain2 | "Makin tinggi, tekanan udara makin kecil. Udara pun mengembang, lalu suhunya turun." | 7 | – |
| Kunci | "Naik seribu meter, suhu turun sekitar enam derajat." | 4 | – |
| Payoff | "Jadi Lembang lebih sejuk karena tempatnya jauh lebih tinggi dari Bandung." | 5 | tada |
| Cta | "Menurutmu, kota mana lagi yang dingin karena tinggi? Tulis di komentar." | 5 | – |

## Brief visual

| Scene | Pola | Judul (≤6 kata, satu kata disorot) | Objek utama | Label | Karakter | Kata kunci → aksi |
|---|---|---|---|---|---|---|
| Hook | visual | Kenapa Lembang **dingin**? | Lereng gunung kapur dengan awan, `Termometer` kecil di puncak | – | – | "dingin" → termometer menurun, napas berembun |
| Explain1 | Bandingkan | Lembang **lebih tinggi** | Dua kolom: bukit tinggi (Lembang) vs dataran rendah (Bandung), garis ketinggian | Lembang; Bandung; seribu tiga ratus meter | – | "Lembang" → kolom kiri naik; "Bandung" → kolom kanan; "delapan ratus" → tanda lebih rendah |
| Explain2 | SebabAkibat | Makin tinggi, makin **dingin** | Sebab: titik-titik udara (`Molekul`) merenggang saat naik; akibat: `Termometer` turun | tekanan kecil; suhu turun | – | "tekanan" → sebab; "mengembang" → molekul merenggang; "turun" → akibat |
| Kunci | Kunci | Naik seribu meter, **enam** derajat | `Termometer` besar turun, tangga ketinggian di sisi | seribu meter; enam derajat | – | "seribu" → tangga naik; "enam" → merkuri turun; warna latar biru dingin |
| Payoff | Bandingkan | Tinggi bikin **sejuk** | Dua termometer: Bandung lebih tinggi merkurinya, Lembang lebih rendah | Bandung; Lembang | – | "Lembang" → termometer kiri; "Bandung" → kanan; "lebih tinggi" → panah naik |
| Cta | visual | Kota **dingin** lainnya? | Peta sederhana dengan tanda tanya di beberapa titik, `Salju` kecil | tulis di komentar | – | "kota" → tanda tanya muncul; "komentar" → ajakan |

Kunci: kalimat "Naik seribu meter, suhu turun sekitar enam derajat." · judul: Naik seribu meter, **enam** derajat · gambar besar: `Termometer` yang turun · keterangan: rata-rata, bisa berbeda tiap tempat · warna latar: biru.

## Objek yang dibutuhkan
Sudah ada: `Termometer`, `Molekul`/`MedanMolekul`, `Salju`, `Awan` di `src/dark-chalk/objek/`. Baru dan berstatus `antre`: lereng gunung kapur (dua ketinggian) dan tangga ketinggian. Acuan gaya: `GunungApi`, `PenampangTanah`.

## Fakta dan sumber (dicek 24 Nov 2026 lewat pencarian web)
| Klaim di narasi | Hasil cek | Sumber |
|---|---|---|
| Lembang lebih dari 1.300 m di atas laut | Sesuai: kecamatan Lembang berada pada 1.312–2.084 m. Kalimat itu tanpa kutipan di Wikipedia; Observatorium Bosscha di Lembang tercatat 1.300–1.310 m (ITB, Wikipedia). Belum ada sumber BMKG. | [Wikipedia: Lembang](https://en.wikipedia.org/wiki/Lembang), [Wikipedia: Bosscha](https://en.wikipedia.org/wiki/Bosscha_Observatory), [ITB](https://itb.ac.id/news/the-journey-of-bosscha-observatory/59202) |
| Pusat Bandung kurang dari 800 m | Sesuai tetapi angka bercabang: 708 m (infobox) atau 768 m (bagian Geografi) di Wikipedia; stasiun bandara 740 m. Dipilih "kurang dari delapan ratus" supaya aman. | [Wikipedia: Bandung](https://en.wikipedia.org/wiki/Bandung) |
| Suhu turun sekitar 6 °C per 1.000 m | Rata-rata standar troposfer sekitar 6,5 °C per 1.000 m; nilai nyata berkisar sekitar 4–7 °C. Jurnal UNY memakai 0,6 °C per 100 m. Narasi memakai "sekitar enam". | [Britannica: Lapse rate](https://www.britannica.com/science/lapse-rate), [Wikipedia: Lapse rate](https://en.wikipedia.org/wiki/Lapse_rate) |
| Makin tinggi, tekanan kecil, udara mengembang, suhu turun | Penjelasan fisika standar (udara naik mengembang dan mendingin). **Belum ada sumber di tabel ini**; tambahkan satu rujukan (mis. Britannica atau NOAA) sebelum tayang. | belum terverifikasi |

Sengaja tidak dipakai: rentang suhu Lembang (17–24 °C, Wikipedia tanpa stasiun dan tanpa kutipan), dan selisih suhu Lembang–Bandung dalam derajat (tidak ada sumber yang menyatakannya; hitungan kasar sekitar 3–4 °C hanya perkiraan). Kata "selalu dingin" tidak dipakai karena prakiraan BMKG untuk Lembang pada November memuat 18–26 °C.

## Caption unggahan dan tag

Untuk Instagram, TikTok, dan YouTube Shorts (bukan caption di layar). Handle akun `@dipapantulis`.

**Caption (Instagram dan TikTok)**
```
Kenapa Lembang dingin? 🥶

Lembang berada lebih dari seribu tiga ratus meter di atas laut, jauh lebih tinggi dari pusat Bandung. Makin tinggi, tekanan udara makin kecil. Udara mengembang dan suhunya turun. Rata-rata, naik seribu meter membuat suhu turun sekitar enam derajat.

Menurutmu, kota mana lagi yang dingin karena tinggi? Tulis di komentar 👇

Follow @dipapantulis, 1 pertanyaan 1 animasi tiap Selasa, Kamis & Sabtu ✏️
```

**Tag**
`#lembang #bandung #jawabarat #suhu #cuaca #faktaunik #animasiedukasi #belajarsains #tahukahkamu #dipapantulis`

**Judul YouTube Shorts:** Kenapa Lembang dingin? #shorts
**Tag YouTube (kolom tag):** kenapa lembang dingin, suhu lembang, lembang bandung, ketinggian dan suhu, fakta unik, animasi edukasi

Catatan: TikTok: aktifkan label konten AI (VO ElevenLabs). Caption hanya memuat isi narasi dan tabel fakta. Jawaban Cta (kota lain) sengaja tidak dibocorkan.

## Sumber foto
- `public/KenapaLembangDingin/bandung-dari-lembang.webp` (1200x675): Bandung viewed from Pagerwangi, Lembang.jpg. Sumber: https://commons.wikimedia.org/wiki/File:Bandung_viewed_from_Pagerwangi,_Lembang.jpg. Lisensi: CC BY-SA 4.0. Pembuat: Afrogindahood. Diambil 2026-11-24.
