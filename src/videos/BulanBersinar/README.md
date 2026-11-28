# BulanBersinar

Kenapa Bulan Bersinar?

- Tema: `paper-cut` · Topik: `planet` · Karakter: (tanpa cast) · 1080×1920, 30 fps
- Format: Hook (pertanyaan 5W1H) → Penjelasan (ABT) → Payoff → Cta.
- Naskah dan tabel shot: [script.md](./script.md) (sumber kebenaran; ubah di sini dulu, baru kode)
- Data scene dan baris VO: [scenes.ts](./scenes.ts)
- Struktur folder: lihat "Struktur video" di CLAUDE.md di root proyek

## Status
- [x] Naskah disetujui Ganjar (28 Nov 2026)
- [x] Objek: tidak ada prop bersama baru (ilustrasi khusus video di assets/kit.tsx)
- [x] Scene visual selesai (views/): beat 1,5–3 dtk, alasan follow, tag akun; storyboard menunggu Ganjar
- [x] Voice over dibuat (Aldo, eleven_v4, 10 baris, 497 huruf, 28 Nov 2026)
- [ ] Ditinjau di Remotion Studio dengan panduan safe zone
- [ ] Render akhir

## Render
`npx remotion render src/index.ts BulanBersinar out/BulanBersinar.mp4`
