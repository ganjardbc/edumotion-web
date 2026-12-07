# GaramEs

Kenapa garam bisa mencairkan es?

- Tema: `dark-chalk` · Topik: `air` · Karakter: (tanpa cast) · 1080×1920, 30 fps
- Format: Hook (pertanyaan 5W1H) → Penjelasan → Payoff → Cta
- Naskah dan tabel shot: [script.md](./script.md) (sumber kebenaran; ubah di sini dulu, baru kode)
- Data scene dan baris VO: [scenes.ts](./scenes.ts)
- Struktur folder: lihat "Struktur video" di CLAUDE.md di root proyek

## Status
- [x] Naskah disetujui Ganjar (7 Des 2026)
- [x] Objek (`props`) baru dicatat `antre` di design-system/edumotion-design-system/props/registry.md; kit kapur dibuat di `assets/kit.tsx` (7 Des 2026)
- [x] Scene visual selesai (`views/`, 7 Des 2026)
- [x] Storyboard ditinjau dan disetujui Ganjar (7 Des 2026) (`out/GaramEs-storyboard.png`)
- [x] Voice over dibuat (`node scripts/vo-generate.mjs --video GaramEs`, 7 Des 2026)
- [ ] Ditinjau di Remotion Studio dengan panduan safe zone
- [ ] Render akhir

Video ini menutup kode uji A3 (kelompok Air) setelah `GelasBerembun` (A1) dan `TitikDidihGunung` (A2), dengan fokus penurunan titik beku air oleh garam.

## Render
`npx remotion render src/index.ts GaramEs out/GaramEs.mp4`
