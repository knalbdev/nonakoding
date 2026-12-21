This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details. [final]

## Pendaftaran Fullstack Vibe Coding Intensive

Halaman `/fullstack-vibe-coding-intensive` menggunakan Next.js Server Action dan Google Sheets. Perlu hosting yang menjalankan server Next.js.

1. Masuk sebagai `nonakoding@gmail.com` di [Google Apps Script](https://script.google.com/home/projects/create). Buat proyek mandiri baru di akun tersebut. Jangan gunakan proyek atau deployment dari akun lain.
2. Salin [scripts/intensive.gs](scripts/intensive.gs) ke Code.gs dan simpan. Pilih fungsi `setupNonakoding`, klik Run, lalu izinkan akses. Buka kedua tautan di Execution log untuk memeriksa spreadsheet dan folder privat. ID tersimpan otomatis sebagai SHEET_ID dan FOLDER_ID. Jalankan ulang di proyek yang sama bila perlu. Pertahankan nama tab Peserta dan urutan kolom A–U.
3. Buat token acak dengan `openssl rand -hex 32`. Di Project Settings → Script properties, tambahkan `INTENSIVE_TOKEN` dengan nilai tersebut.
4. Pilih Deploy → New deployment → Web app. Pilih Execute as Me dan Who has access Anyone agar server bisa mengirim tanpa login Google. Setujui izin dan salin URL berakhiran /exec. Skrip memeriksa token sebelum mengakses data.
5. Isi semua variabel berikut di .env.local dan pengaturan environment hosting sebelum build. Jangan gunakan awalan NEXT_PUBLIC_. Mulai ulang dev server atau build dan deploy ulang.

```dotenv
INTENSIVE_URL=https://script.google.com/macros/s/ID_DEPLOYMENT/exec
INTENSIVE_TOKEN=token_yang_sama_dengan_script_properties
INTENSIVE_PRICE=
INTENSIVE_BANK=
INTENSIVE_ACCOUNT=
INTENSIVE_RECIPIENT=
```

6. Kirim data uji lewat /fullstack-vibe-coding-intensive dan periksa kolom A–U serta tautan gambar di T. Kirim lagi dengan email yang sama. Hanya satu baris yang boleh tersimpan. Hapus gambar dan baris uji sebelum membuka pendaftaran.

Email yang sudah tercatat tidak menimpa data lama. Konfirmasi hanya tampil di web. Jika mengganti kode Apps Script, perbarui versi melalui Deploy → Manage deployments.

Isi harga dalam rupiah tanpa titik, nama bank, nomor rekening (pertahankan nol di depan), dan nama pemilik rekening. Pendaftaran nonaktif sampai konfigurasi lengkap. Data tujuan transfer ditampilkan kepada peserta. Jangan bagikan token.

Akun yang menjalankan skrip harus bisa menulis ke folder bukti transfer yang dibuat setupNonakoding. Batasi akses folder dan spreadsheet ke petugas verifikasi. Saat memperbarui deployment, izinkan akses Drive. Gunakan gambar dummy JPG, PNG atau WebP maksimal 3 MB untuk pengujian. Server menyimpan ulang gambar sebagai JPEG tanpa metadata.

Panitia mencocokkan nominal tagihan (S) dan bukti transfer (T) dengan mutasi bank sebelum mengubah status di U dari “Menunggu verifikasi” menjadi “Terverifikasi” atau “Perlu koreksi”. Hubungi peserta untuk koreksi lewat kontak yang terdaftar. Kiriman ulang dengan email yang sama tidak mengganti bukti.
