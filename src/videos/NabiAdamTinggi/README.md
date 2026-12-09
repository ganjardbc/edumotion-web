# NabiAdamTinggi

Berapa tinggi Nabi Adam sebenarnya?

- Tema: `dark-chalk` · Topik: `sejarah` · Karakter: perbandingan siluet kapur di Hook (permintaan Ganjar) · 1080×1920, 30 fps
- Kerangka cerita: **ABT** (`Hook → Explain1–3 → Kunci → Payoff → Cta`). Diperbarui 9 Des 2026 dari format lama (`Setup`/`Twist`) ke format baru dengan riset hadis primer, variasi standar *dhira'*, catatan fosil, tafsir Ibnu Hajar, alasan follow di detik 20–25 (`@dipapantulis`), serta caption unggahan dan tag.
- Naskah dan tabel shot: [script.md](./script.md) (sumber kebenaran; ubah di sini dulu, baru kode)
- Data scene dan baris VO: [scenes.ts](./scenes.ts)
- Struktur folder: lihat "Struktur video" di CLAUDE.md di root proyek

## Status
- [x] Riset mendalam & naskah format baru disetujui Ganjar (9 Des 2026)
- [x] `scenes.ts` dan `views/` diperbarui sesuai naskah terbaru (9 Des 2026)
- [x] Storyboard ditinjau dan disetujui Ganjar (`out/NabiAdamTinggi-storyboard.png`, 9 Des 2026)
- [x] Voice over dibuat (`node scripts/vo-generate.mjs --video NabiAdamTinggi`, 7 baris / 818 huruf, 9 Des 2026)
- [ ] Ditinjau di Remotion Studio dengan panduan safe zone
- [ ] Render akhir

## Render
`npx remotion render src/index.ts NabiAdamTinggi out/NabiAdamTinggi.mp4`
