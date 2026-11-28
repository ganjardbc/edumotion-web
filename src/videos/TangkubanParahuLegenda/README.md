# TangkubanParahuLegenda

Siapa yang menendang perahu sebesar gunung?

- Tema: `paper-cut-3d` · Topik: `alam` · Karakter: (tanpa cast) · 1080×1920, 30 fps
- Format: Hook (pertanyaan 5W1H) → Penjelasan → Payoff → Cta
- Naskah dan tabel shot: [script.md](./script.md) (sumber kebenaran; ubah di sini dulu, baru kode)
- Data scene dan baris VO: [scenes.ts](./scenes.ts)
- Struktur folder: lihat "Struktur video" di CLAUDE.md di root proyek

## Status
- [x] Naskah disetujui Ganjar (28 Nov 2026)
- [ ] Objek (`props`) yang dibutuhkan sudah ada atau dicatat `antre` di design-system/edumotion-design-system/props/registry.md
- [x] Scene visual draf pertama (views/); storyboard menunggu persetujuan Ganjar, bentuk gunung masih perlu dicocokkan (assets/kit.tsx, bentukTP)
- [ ] Voice over dibuat (`node scripts/vo-generate.mjs --video TangkubanParahuLegenda`, setelah persetujuan Ganjar)
- [ ] Ditinjau di Remotion Studio dengan panduan safe zone
- [ ] Render akhir

## Render
`npx remotion render src/index.ts TangkubanParahuLegenda out/TangkubanParahuLegenda.mp4`
