# KapalBesiMengapung

Kenapa besi tenggelam, tetapi kapal mengapung?

- Tema: `dark-chalk` · Topik: `air` · Karakter: (tanpa cast) · 1080×1920, 30 fps
- Format: Hook (satu pertanyaan 5W1H) → Penjelasan → Payoff → Cta
- Naskah dan tabel shot: [script.md](./script.md) (sumber kebenaran; ubah di sini dulu, baru kode)
- Data scene dan baris VO: [scenes.ts](./scenes.ts)
- Struktur folder: lihat "Struktur video" di CLAUDE.md di root proyek

## Perbedaan dari video sebelumnya

Hook memakai satu pertanyaan kontras. Penjelasan membedakan massa jenis rata-rata dari gaya apung. Ajakan mengikuti seri air ditempatkan sekitar detik 20–25, sebelum pertanyaan CTA.

## Status
- [x] Naskah disetujui Ganjar melalui arahan “kerjakan semuanya” (30 Nov 2026)
- [x] Objek baru dicatat berstatus `draf` di design-system/edumotion-design-system/props/registry.md
- [x] `scenes.ts` dan `views/` diselaraskan dengan naskah
- [x] Voice over dibuat: 6 baris, 803 huruf (≈803 kredit), 1 Des 2026
- [x] Storyboard dirender dan diperiksa secara visual (1 Des 2026): [KapalBesiMengapung-storyboard.png](../../../out/KapalBesiMengapung-storyboard.png)
- [ ] Persetujuan storyboard Ganjar masih menunggu
- [ ] Ditinjau di Remotion Studio dengan panduan safe zone (Studio gagal dibuka: batas file watcher `EMFILE`; storyboard sudah diperiksa dari hasil render)
- [ ] Render akhir

## Render
`npx remotion render src/index.ts KapalBesiMengapung out/KapalBesiMengapung.mp4`
