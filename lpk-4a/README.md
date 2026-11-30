
# LPK 4A - REST API Express.js dengan CRUD In-Memory

## 1. Deskripsi Proyek

Proyek ini merupakan implementasi REST API sederhana menggunakan Node.js dan Express.js.

API ini digunakan untuk mengelola data barang dengan operasi CRUD (Create, Read, Update, Delete). Data disimpan sementara menggunakan array (in-memory), tanpa menggunakan database.

## 2. Teknologi yang Digunakan

- Node.js
- Express.js
- Nodemon
- Postman
- JavaScript

## 3. Alamat Server

Server berjalan secara lokal pada:

http://localhost:3000

Base URL API:

http://localhost:3000/api/items

## 4. API Endpoints

### A. GET Semua Data

- Method: GET
- Endpoint: `/api/items`
- Fungsi: Menampilkan seluruh data barang.
- Request Body: Tidak diperlukan.
- Status Code: 200 OK

Contoh Response:

```json
{
  "sukses": true,
  "data": [
    {
      "id": 1,
      "nama": "Laptop",
      "harga": 7500000
    }
  ]
}
```

### B. GET Data Berdasarkan ID

- Method: GET
- Endpoint: `/api/items/:id`
- Fungsi: Menampilkan data barang berdasarkan ID.
- Request Body: Tidak diperlukan.
- Status Code:
  - 200 OK: Data ditemukan.
  - 404 Not Found: Data tidak ditemukan.

Contoh URL:

`http://localhost:3000/api/items/1`

### C. POST Tambah Data

- Method: POST
- Endpoint: `/api/items`
- Fungsi: Menambahkan data barang baru.
- Content-Type: application/json
- Status Code:
  - 201 Created: Data berhasil ditambahkan.
  - 400 Bad Request: Data wajib tidak diisi.

Contoh Request Body:

```json
{
  "nama": "Keyboard",
  "harga": 250000
}
```

### D. PUT Update Data

- Method: PUT
- Endpoint: `/api/items/:id`
- Fungsi: Memperbarui data barang berdasarkan ID.
- Content-Type: application/json
- Status Code:
  - 200 OK: Data berhasil diperbarui.
  - 404 Not Found: Data tidak ditemukan.

Contoh URL:

`http://localhost:3000/api/items/1`

Contoh Request Body:

```json
{
  "harga": 7500000
}
```

### E. DELETE Hapus Data

- Method: DELETE
- Endpoint: `/api/items/:id`
- Fungsi: Menghapus data barang berdasarkan ID.
- Request Body: Tidak diperlukan.
- Status Code:
  - 200 OK: Data berhasil dihapus.
  - 404 Not Found: Data tidak ditemukan.

Contoh URL:

`http://localhost:3000/api/items/2`

## 5. Cara Menjalankan Project

1. Buka folder proyek lpk-4a.
2. Buka terminal pada folder tersebut.
3. Jalankan perintah:

```bash
npm install
```

4. Jalankan server:

```bash
npm run dev
```

5. Server dapat diakses melalui:

`http://localhost:3000`

## 6. Pengujian API

Pengujian dilakukan menggunakan aplikasi Postman dengan lima operasi HTTP:

1. GET semua data.
2. GET data berdasarkan ID.
3. POST tambah data.
4. PUT update data.
5. DELETE hapus data.

## 7. Penyimpanan Data

Data barang disimpan menggunakan array (in-memory) di dalam server.js. Oleh karena itu, data tidak tersimpan secara permanen dan dapat kembali ke kondisi awal ketika server dijalankan ulang.
