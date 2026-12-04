# AGENTS.md

Konteks untuk agent AI apa pun (Claude Code, Codex, Pi, Antigravity, Cursor, dll.). **Aturan lengkap ada di [CLAUDE.md](CLAUDE.md)**: nama berkasnya khusus Claude, isinya berlaku untuk semua agent. Bila aturan berubah, perbarui CLAUDE.md dan skill terkait, bukan hanya berkas ini.

## Apa project ini
`edumotion-web` membuat video animasi edukasi untuk akun `@dipapantulis`: vertikal 1080×1920, 30 fps, 30–120 detik, satu narator (suara Aldo, di luar layar), dibangun sebagai cerita. Remotion 4, React 19, TypeScript, ElevenLabs. Jangan dicampur dengan `remotion-web` (proyek terpisah). Bahasa kerja: Indonesia, "aku" dan "kamu"; komentar kode juga Bahasa Indonesia.

## Rujukan
| Butuh | Baca |
|---|---|
| Format, cerita, fakta, struktur video, VO, cara bekerja | [CLAUDE.md](CLAUDE.md) |
| Rincian tema (Dark Chalk, kertas, paper-cut) | [docs/tema.md](docs/tema.md), `src/dark-chalk/README.md` |
| Akun, audiens, bio, data | [docs/akun.md](docs/akun.md) |
| Status tiap video | `src/videos/<Nama>/README.md` bagian "Status" |
| Props dan registry | `design-system/edumotion-design-system/props/` |

## Skill (`.agents/skills/`; `.claude/skills/` hanya symlink)
Buka `SKILL.md`-nya sebelum mengerjakan tugas bila agent-mu tidak memuatnya otomatis.
- `edumotion-video`: pintu masuk wajib untuk membuat atau mengubah video.
- `edumotion-naskah`: `script.md`, brief visual, narasi, ide topik.
- `edumotion-vo`: voice over (berbayar, wajib persetujuan).
- `remotion-*`: teknik Remotion. `remotion-create` jangan dipakai untuk membuat proyek baru.

## Aturan yang paling sering dilanggar
1. Video baru hanya lewat `npm run video:new` (lihat CLAUDE.md "Struktur video"). **`--tema` dipilih Ganjar per video; bila belum disebut, tanyakan.**
2. **Gerbang persetujuan:** naskah dan brief → Ganjar → `scenes.ts` → `views/` → storyboard → Ganjar → VO (persetujuan lagi) → render. Berhenti di tiap gerbang.
3. Hook → Penjelasan → Payoff → Cta; Hook satu pertanyaan 5W1H ≤6 kata. Semua kalimat `who: "narator"`. Tanpa karakter di layar kecuali diminta.
4. Gerak dipicu `at("kata")`; animasi hanya dari `useCurrentFrame()`. Tanpa hex di `src/videos/<Nama>/`.
5. Setiap angka dan klaim bersumber di `script.md`; sumber bertentangan ditulis sebagai perbedaan.
6. **VO memakai kredit berbayar**; jangan menyentuh `.env.local`.
7. Caption unggahan dan tag selalu ditulis di `script.md`.

## Verifikasi dan commit
- `npm run lint` sebelum menyatakan selesai (peringatan boleh, galat tidak). Tanpa Studio: `npx remotion still src/index.ts <Nama>-Storyboard out/<Nama>-storyboard.png` lalu lihat gambarnya (tambahkan `--props='{"animatic":true}'` untuk menilai tempo).
- Jangan commit `out/`, `.env.local`, `node_modules/`. Commit hanya bila diminta, pesan berbahasa Indonesia gaya `feat(<ruang>): ...`.
