# Mini Project - React (Vite)

Lihat README utama pada folder [`pertemuan-21-22-form-validasi-spa`](../README.md) untuk penjelasan lengkap form & validasi, cara menjalankan, dan kaitannya dengan Tugas Project Mandiri.

Lengkapi setiap `// TODO` pada `src/components/MahasiswaForm.jsx` (fungsi `validate()` & `handleSubmit()`), lalu jalankan:

```bash
cp .env.example .env
npm install
npm run dev
```

Jalankan backend di folder `../backend` terlebih dahulu dan pastikan `.env` backend berisi `MONGODB_URI` serta `JWT_SECRET`. Atur `VITE_API_BASE_URL` pada `.env` frontend (contoh: `http://localhost:3000`). Setelah membuat akun atau login, data mahasiswa yang ditambahkan, diedit, atau dihapus akan dikirim ke API dan disimpan di MongoDB.
