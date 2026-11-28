# Edumotion Web

Proyek Remotion untuk akun animasi 2D edukasi di Instagram dan TikTok: video pendek vertikal (1080×1920, 30 fps, 30–120 detik) yang dibawakan narator, dibangun sebagai cerita. Gaya visual bawaan sejak 28 Nov 2026: paper-cut 3D (tema lama kertas berpetak dan Dark Chalk tetap tersedia); karakter di layar hanya bila diminta (stickman Ganjar atau cast, tidak berbicara). Aturan lengkap, keputusan akun, dan struktur video ada di [CLAUDE.md](CLAUDE.md); design system di [design-system/edumotion-design-system/](design-system/edumotion-design-system/readme.md).

## Perintah

```console
npm i --loglevel=error      # pasang dependensi
npm run dev                 # Remotion Studio
npm run lint                # eslint + tsc + check-videos + lint-props (jalankan sebelum selesai)
npm run build               # bundle
npm run video:new -- <NamaPascalCase> "<Judul>" --topic <topik> --tema <paper-cut-3d|dark-chalk|kertas|paper-cut> [--cast <id,id>] --voice <suara>
npm run cast:export         # ekspor paket cast ke design-references/tako_cast/
npx remotion render         # render video
```

## Isi proyek

| Folder | Isi |
|---|---|
| `src/characters/tako/`, `src/characters/cast/` | Tako dan 18 karakter cast (`<CastCharacter id=... />`; 17 memakai rig bersama, Ganjar memakai stickman di `src/characters/ganjar/`) |
| `src/props/` | Objek SVG berkontrak: `body`, `umum`, `antariksa`, `cuaca`, `teknologi`, `sejarah` (katalog: `design-system/.../props/registry.md`) |
| `src/explainers/` | Komponen penjelas dan pola (`pola/`): Caption, HookText, CorrectionCard, Callout, Lensa, BarCompare, Timeline, MetaphorSwap, Transition, ProgressDots, EndCard, ThumbnailCard, dan lainnya |
| `src/assets/backdrops/` | Latar. Video hanya memakai `EduBackdrop` bawaan (`kertas`); jenis lain tetap ada di pustaka |
| `src/assets/effects/` | Efek deterministik: Confetti, Sparkle, SpeedLines, PopBurst, Bubbles |
| `src/themes/` | Tema `edumotion` dan palet topik (`TOPIC_COLORS`) |
| `src/videos/` | Video edukasi, satu folder per video; dibuat lewat `video:new` |
| `AGENTS.md`, `.agents/skills/` | Konteks dan skill untuk agent AI (Claude Code, Codex, Pi, Antigravity, dll.); `.claude/skills/` hanya symlink |
| `scripts/` | `new-short`, `check-videos`, `lint-props`, `export-cast-pack`, skrip voice over |

## Meninjau di Studio

Komposisi dan Still untuk memeriksa hasil kerja tanpa membuat video:

| Id | Menampilkan |
|---|---|
| `TakoCastDemo` | Semua karakter cast beraksi, lalu berkumpul bersama Tako |
| `TakoCastExpressions` | Lembar ekspresi satu karakter (ganti `id` di panel props) |
| `ExplainersDemo` | Komponen penjelas, tiga transisi, dan kartu penutup |
| `EffectsDemo` | Lima efek visual |
| `PropsSheet` | Semua objek di `src/props/` dalam satu lembar |
| `ThumbnailDemo` | Contoh kartu sampul |
| `EduBackdrops` | Matriks latar edu × topik |

## Catatan keamanan

`.env.local` berisi API key ElevenLabs; jangan dibaca, dicetak, atau di-commit. Voice over berbayar: tampilkan jumlah baris dan huruf dan minta persetujuan sebelum `scripts/vo-generate.mjs` dijalankan.
