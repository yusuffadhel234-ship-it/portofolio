# Yusuf Portfolio Backend

## Menjalankan

```bash
cd Backend
npm install
cp .env.example .env
npm run dev
```

API tersedia di `http://localhost:5000/api`. Endpoint kontak membatasi lima percobaan per 15 menit. Tanpa konfigurasi SMTP, pesan diterima dan dicatat ke log server.
