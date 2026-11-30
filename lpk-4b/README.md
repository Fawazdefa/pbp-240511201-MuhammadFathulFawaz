# LPK 4B — REST API Items (Express + Mongoose + MongoDB Atlas)

Project backend REST API sederhana menggunakan **Node.js**, **Express.js**, dan **MongoDB Atlas** (melalui **Mongoose**) untuk mata kuliah Pemrograman Berbasis Platform (PBP).

## Struktur Folder

- `models/Item.js` — Skema dan model Mongoose untuk resource `Item` (`nama`, `harga`, `kategori`, serta `timestamps`).
- `routes/items.js` — Router endpoint CRUD (`/api/items`) beserta penanganan status HTTP (`200`, `201`, `400`, `404`, `500`).
- `server.js` — Konfigurasi environment (`dotenv`), middleware JSON, koneksi MongoDB Atlas, *fallback* `404` JSON, dan *listener* server.
- `.env` — Variabel lingkungan (`PORT`, `MONGODB_URI`) — diabaikan oleh Git.
- `.gitignore` — Daftar file/folder yang dikecualikan dari Git (`node_modules/`, `.env`).
- `package.json` — Konfigurasi dependensi dan script (`start`, `dev`).

## Konfigurasi & Menjalankan Project

1. Install dependensi:
   ```bash
   npm install