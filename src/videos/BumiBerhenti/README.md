# BumiBerhenti

Kalau Bumi Berhenti Berputar?

- Tema: `paper-cut-3d` · Topik: `planet` · Karakter: (tanpa cast) · 1080×1920, 30 fps
- Format: Hook (pertanyaan 5W1H) → Penjelasan → Payoff → Cta
- Naskah dan tabel shot: [script.md](./script.md) (sumber kebenaran; ubah di sini dulu, baru kode)
- Perbedaan dari video sebelumnya: memakai kerangka Pengandaian dan paper-cut 3D untuk simulasi gerak, tanpa tokoh.
- Data scene dan baris VO: [scenes.ts](./scenes.ts)
- Struktur folder: lihat "Struktur video" di CLAUDE.md di root proyek

## Status
- [x] Naskah disetujui Ganjar (28 November 2026)
- [x] Prop bersama ditinjau; ilustrasi baru khusus video ada di `assets/kit.tsx`
- [x] Scene visual selesai (views/ dan assets video)
- [ ] Storyboard disetujui Ganjar
- [ ] Voice over dibuat (`node scripts/vo-generate.mjs --video BumiBerhenti`, setelah persetujuan Ganjar)
- [ ] Ditinjau di Remotion Studio dengan panduan safe zone
- [ ] Render akhir

## Render
`npx remotion render src/index.ts BumiBerhenti out/BumiBerhenti.mp4`
