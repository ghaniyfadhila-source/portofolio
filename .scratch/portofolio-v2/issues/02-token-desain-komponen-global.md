# 02: Token desain & komponen global

**What to build:** Terjemahan lembar "Sistem & Komponen" FigCraft ke kode: palet, tipografi, ritme spasi, radius, gerak halus, dan komponen UI yang dipakai ulang di seluruh situs. Navbar desktop, topbar mobile ringkas, bottom navbar mobile (bar tinta melayang dengan 4 item ikon+label dan item aktif bertanda lingkaran aksen), serta Footer sudah tampil di Beranda dan bisa dipakai bernavigasi dengan keyboard.

**Blocked by:** 01

**Status:** done

- [x] 14 variabel warna light dari lembar acuan tersedia sebagai token (canvas, surface, surface-warm, ink, ink-soft, text, text-secondary, text-muted, on-ink, on-ink-muted, accent, border, border-dark, accent-on-dark).
- [x] Tiga keluarga font (Archivo, Playfair Display italic, Noto Sans Mono) termuat mandiri; skala tipografi display, H2, kata aksen, lead, isi pendukung, label/meta sesuai acuan.
- [x] Komponen Button (dark/light), Chip, Tautan panah, SectionHeader, dan Breadcrumb tersedia dan dipakai di Beranda.
- [x] Navbar desktop menaut ke Tentang, Proyek, Keahlian, Sertifikat, Kontak; brand menuju `/`.
- [x] Topbar mobile hanya memuat brand (tautan ke `/`), tinggi 56 px.
- [x] Bottom navbar mobile (`position: fixed`, aman untuk `safe-area-inset-bottom`) punya 4 item: Beranda (`/`), Proyek (`/proyek`), Tentang (`/tentang`), Kontak (`/kontak`); item aktif ditandai lingkaran aksen dan `aria-current="page"`; target sentuh ≥ 44 px; konten dan footer punya ruang bawah agar tidak tertutup bar; fokus keyboard terlihat dan urutan tab wajar (skip link tetap item pertama).
- [x] Footer memuat identitas dan tautan sosial dari data Profil.
- [x] Tidak ada gradien ungu, glow, atau animasi berat.

## Resolusi
Implementasi dan verifikasi lokal selesai.
