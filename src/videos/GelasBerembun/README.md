# GelasBerembun

Kenapa gelas dingin bisa berkeringat?

- Tema: `dark-chalk` · Topik: `air` · Karakter: (tanpa cast) · 1080×1920, 30 fps
- Format: Hook (pertanyaan 5W1H) → Penjelasan → Payoff → Cta
- Naskah dan tabel shot: [script.md](./script.md) (sumber kebenaran; ubah di sini dulu, baru kode)
- Data scene dan baris VO: [scenes.ts](./scenes.ts)
- Struktur folder: lihat "Struktur video" di CLAUDE.md di root proyek

## Status
- [x] Naskah disetujui Ganjar (6 Des 2026)
- [x] Objek baru dicatat `antre` di design-system/edumotion-design-system/props/registry.md; aset kapur khusus video dibuat di `assets/`
- [x] Scene visual ditulis (views/)
- [x] Storyboard hasil revisi ditinjau dan disetujui Ganjar (7 Des 2026) (`out/GelasBerembun-storyboard.png`)
- [x] Voice over dibuat (`node scripts/vo-generate.mjs --video GelasBerembun`, 7 Des 2026)
- [ ] Ditinjau di Remotion Studio dengan panduan safe zone
- [ ] Render akhir

Remotion Studio belum terbuka: watcher berhenti dengan `EMFILE` (batas sistem). Lembar storyboard berhasil dirender.

Video ini membuka uji tema air A1. Dibanding EsBatuMengapung, fokusnya kondensasi dari udara, bukan kepadatan es.

## Render
`npx remotion render src/index.ts GelasBerembun out/GelasBerembun.mp4`
