# Yusuf Portfolio

Portofolio futuristik Yusuf Fadheel Syahriansyah, dibangun dengan React/Vite dan Express.

## Struktur

- `Frontend/`: aplikasi React
- `Backend/`: REST API Express

## Menjalankan

Terminal 1:

```bash
cd Backend
npm install
copy .env.example .env
npm run dev
```

Terminal 2:

```bash
cd Frontend
npm install
npm run dev
```

Buka `http://localhost:5173`. API berjalan di `http://localhost:5000/api`.

## Foto profil

Letakkan foto pas foto pada:

`Frontend/public/assets/profile.jpg`

Foto akan dipotong lingkaran dengan object-fit cover dan posisi atas. Jika file belum ada, aplikasi menampilkan fallback inisial `YF`.
