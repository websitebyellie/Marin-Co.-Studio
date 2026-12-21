# Marin & Co. Studio: Landing Page Brief

## 1. Ringkasan
- **Brand:** Marin & Co. Studio
- **Jenis:** Media + marketing agency
- **Tagline:** Content that moves. Ads that sell.
- **Tujuan halaman:** Dapat booking free audit (15 menit) dari owner bisnis internasional
- **Aksi tunggal (CTA):** Get My Free Audit
- **Catatan:** Brand fiktif untuk portfolio, jadi case study konten Vlox. Timebox 1 hari sampai live.

## 2. Target Audiens
- Owner bisnis kecil-menengah, pasar internasional
- Niche: wedding vendor, kafe, fashion, coach, brand online
- Kondisi: rutin posting tapi sepi closing
- Masalah utama: konten bagus, tapi gk ada sistem yang ngarah ke penjualan

## 3. Offer
| Paket | Isi |
|---|---|
| Content | Konten bulanan (reels, carousel, caption) |
| Growth | Konten + iklan berbayar |
| Full Funnel | Konten + iklan + landing page + tracking |

- **Hook:** Free 15-minute audit akun sosial
- **Harga:** Tidak ditampilkan, arahkan ke audit

## 4. Brand dan Visual
- **Personality:** Hangat, percaya diri, to the point, kesan studio manusia (bukan SaaS dingin)
- **Palet Ink & Sky:**
  - Background: `#FBF9F4` (krem tipis)
  - Teks utama: `#101B33` (navy)
  - Primer (CTA, link): `#2F5BEA`
  - Aksen: `#A9C8FF` (jangan jadi teks di bg terang)
  - Surface: `#EEF2FA`
  - Section CTA akhir: bg `#0B1F3A`
- **Proporsi:** 60% netral, 30% biru gelap, 10% aksen
- **Dilarang:** Warna oranye
- **Font:** Fraunces (heading serif tebal), Inter (body)
- **Logo:** Wordmark teks. "Marin" besar, "& Co." kecil miring di bawah. Tanpa ikon.

## 5. Struktur Halaman
1. **Hero:** headline, subheadline, CTA, 3 angka proof (counter animasi)
2. **Masalah:** 3 pain point yang dirasakan target
3. **Layanan:** 3 paket (Content, Growth, Full Funnel)
4. **Portfolio:** 3 mini case, hasil angka dulu baru visual
5. **Proses:** 4 langkah (Audit, Strategy, Create, Scale)
6. **Testimoni:** 2 sampai 3 kutipan
7. **CTA akhir + form audit:** bg navy gelap, form 2 tahap
8. **Footer:** logo, handle sosial, email

## 6. Copy Awal (draft)
- **Headline hero:** Content that moves. Ads that sell.
- **Sub:** We help small brands turn scrolling into sales.
- **CTA:** Get My Free Audit
- **Masalah 1:** You post every week, but nobody buys.
- **Masalah 2:** Your ads burn money with no clear result.
- **Masalah 3:** Your content and your sales never talk to each other.

## 7. Logika Interaksi (JS)
- **Counter angka:** animasi naik saat section masuk viewport (IntersectionObserver)
- **Sticky CTA:** muncul setelah scroll lewat hero
- **Form 2 tahap:**
  - Tahap 1: nama, email
  - Tahap 2: handle sosial, tujuan utama
- **Validasi:** email wajib valid, tombol disabled sampai terisi
- **Reveal on scroll:** fade-up ringan, jangan lebay

## 8. Teknis
- **Stack:** HTML, CSS, JS vanilla, tanpa framework
- **Layout:** mobile-first, breakpoint 640 / 1024
- **Kecepatan:** gambar dikompres, font di-preload
- **Aksesibilitas:** kontras teks lolos, fokus tombol terlihat
- **Hosting:** statis, deploy via GitHub Pages atau Netlify

## 9. Handle dan Domain (cek dulu)
- Domain: `marinandco.studio` atau `marinco.studio`
- IG: `@marinandco` atau `@marin.studio`
- Google nama "Marin & Co." untuk cek bentrok di niche yang sama

## 10. Definisi Selesai
- [ ] 8 section jadi dan responsif
- [ ] Form audit berfungsi
- [ ] Live dengan link publik
- [ ] Screenshot 5 sampai 6 section siap jadi carousel konten