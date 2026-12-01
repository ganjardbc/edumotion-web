# Kenapa air panas kadang membeku lebih cepat?

Topik: air · Tema: dark-chalk · Suara: narator (aldo) · Karakter di layar: tanpa karakter
Status naskah: disetujui Ganjar (30 Nov 2026)

Struktur: Hook → Explain1–3 → Payoff → Cta. Perkiraan 38 detik (sekitar 80 kata, belum termasuk jeda antarscene).
Jawaban satu kalimat (calon Payoff): Efek Mpemba bisa muncul pada kondisi tertentu, tetapi tidak selalu.
Pertanyaan Hook (5W1H): Kenapa air panas kadang membeku duluan?
Kerangka cerita: **ABT**. Hook → And (Explain1: logikanya air panas lebih lambat) → But (Explain2: pada kondisi tertentu air panas bisa membeku lebih dulu) → Therefore (Explain3: hasil tidak selalu berulang dan awal kristal es ikut berpengaruh) → Payoff jujur.
Alasan follow (Explain3, sekitar detik 20–25): "Follow untuk seri air berikutnya." Beda dari video sebelumnya: topik yang belum tuntas dan tidak memberi jawaban tunggal; ini sengaja, supaya memancing komentar. Perbandingan retensi dan komentar dengan video yang berjawaban pasti.

**Peringatan klaim:** efeknya hanya muncul pada kondisi tertentu dan tidak selalu berulang. Jangan menyiratkan air panas secara umum membeku lebih cepat. Sumber 2025 yang dipakai masih berupa preprint.

## Naskah

| Scene | Narasi (narator) | Dur (dtk) | SFX |
|---|---|---|---|
| Hook | "Dua gelas air masuk ke freezer. Ada yang melaporkan, gelas yang panas membeku lebih dulu. Kenapa?" | 6 | pop |
| Explain1 | "Logikanya, air panas harus turun suhu dulu. Jadi seharusnya ia lebih lambat membeku." | 7 | – |
| Explain2 | "Tapi dalam kondisi tertentu, air panas kadang membeku lebih dulu. Ini disebut efek Mpemba." | 7 | – |
| Explain3 | "Percobaan lain tidak selalu menemukannya. Awal terbentuknya kristal es bisa mengubah hasil. Follow untuk seri air berikutnya." | 8 | – |
| Payoff | "Jadi, efek Mpemba bisa muncul pada kondisi tertentu, tetapi tidak selalu." | 5 | tada |
| Cta | "Menurutmu, kenapa hasil percobaannya bisa berbeda?" | 5 | – |

## Brief visual

Tema: Dark Chalk (papan tulis hijau tanpa bingkai, garis kapur putih, aksen emas, gerak patah-patah). Tanpa tokoh. Scene Explain memakai pola dari `src/dark-chalk/pola`.

| Scene | Pola | Judul (≤6 kata) | Objek utama | Label | Kata kunci → aksi |
|---|---|---|---|---|---|
| Hook | visual | Panas **membeku** duluan? | Dua `GelasAir` berdampingan: kiri uap hangat oranye, kanan air dingin es + `Ikon` snowflake; lapisan es tumbuh di gelas panas | panas; dingin | "freezer" → keping salju/es muncul; "membeku" → gelas panas membeku lebih dulu |
| Explain1 | `Bandingkan` | Air panas turun **suhu** dulu | Kiri: `Termometer` panas (oranye) turun ke dingin; kanan: `Termometer` dingin (es) sudah rendah + gelas | panas; dingin | "turun" → indikator termometer panas turun; "lebih lambat" → panel kanan dingin tersorot |
| Explain2 | `SebabAkibat` | Kondisi **tertentu**: urutan terbalik | Atas: `GelasAir` panas dengan uap + keping salju; bawah: `GelasAir` membeku dengan `KubusEs` lebih dulu + label Mpemba | kondisi tertentu; efek Mpemba | "kadang membeku lebih dulu" → panah emas & gelas membeku muncul; "efek Mpemba" → label emas Mpemba |
| Explain3 | `Bandingkan` | Hasilnya tidak **selalu** sama | Kiri: Percobaan A (panas beku dulu); kanan: Percobaan B (dingin beku dulu, `KubusEs` muncul di kanan); tag `@dipapantulis` di tengah bawah | percobaan A; percobaan B | "tidak selalu" → panel kanan muncul berbeda; "kristal es" → kristal es tumbuh berbeda waktu; "Follow" → tag `@dipapantulis` muncul |
| Payoff | visual | Bisa muncul, tidak **selalu** | Dua `GelasAir` di atas garis neraca kapur berayun, tanda `?` emas di tengah | kondisi tertentu | "kondisi tertentu" → ayunan neraca & gelas panas membeku muncul |
| Cta | visual | Kenapa hasilnya **berbeda**? | Dua `GelasAir` (panas & dingin) dengan panah melingkar dan tanda `?` emas di tengah | panas; dingin | "berbeda" → kristal es & tanda tanya berputar muncul |

Kunci: tidak dipakai.

## Objek yang dibutuhkan
Memakai komponen pustaka `src/dark-chalk/`: `GelasAir`, `KubusEs`, `Termometer`, `Salju`, `Ikon` (`snowflake`, `flame`), `Garis`, `Teks`, `Label`, dan pola `Bandingkan`, `SebabAkibat`. Tidak butuh props baru di `src/props/`.

## Fakta dan sumber
| Klaim | Sumber | Status |
|---|---|---|
| Efek Mpemba berarti sampel yang awalnya lebih panas kadang membeku lebih dulu | [Klimov & Finkelstein, 2025 preprint](https://arxiv.org/abs/2508.05607) | percobaan terkontrol; hanya muncul saat suhu freezer dekat suhu pembentukan es |
| Waktu pembekuan kedua sampel sangat bervariasi karena awal pembentukan es bersifat acak | [Klimov & Finkelstein, 2025 preprint](https://arxiv.org/abs/2508.05607) | dijelaskan melalui sifat stokastik pembentukan kristal es |
| Burridge dan Linden tidak menemukan bukti bermakna dalam eksperimen mereka | [Burridge & Linden, Scientific Reports (2016)](https://www.nature.com/articles/srep37665) | studi terkontrol menyimpulkan hasil tersebut tidak muncul secara bermakna dan berulang |

Tidak dipakai di narasi: tahun, nama penemu, dan penjelasan mekanisme (penguapan, gas terlarut, dll.) karena belum ada konsensus.

## Caption unggahan dan tag

**Caption (Instagram dan TikTok)**
```
Kenapa air panas kadang membeku lebih cepat? 🧊

Dalam kondisi tertentu, air panas kadang membeku lebih dulu. Fenomena ini disebut efek Mpemba. Namun, hasilnya tidak selalu berulang. Satu penelitian mengaitkan variasi itu dengan awal terbentuknya kristal es.

Menurutmu, kenapa hasil percobaannya bisa berbeda? Tulis di komentar 👇

Follow @dipapantulis, 1 pertanyaan 1 animasi tiap hari ✏️
```

**Tag**
`#efekmpemba #airpanas #membeku #fisika #air #faktaunik #animasiedukasi #belajarsains #tahukahkamu #dipapantulis`

**Judul YouTube Shorts:** Kenapa air panas kadang membeku lebih cepat? #shorts
**Tag YouTube (kolom tag):** efek Mpemba, air panas, membeku, fisika, sains, animasi edukasi

Catatan: TikTok: aktifkan label konten AI (VO ElevenLabs). Jangan membocorkan jawaban Cta; jangan menambah klaim yang tidak ada di tabel fakta.
