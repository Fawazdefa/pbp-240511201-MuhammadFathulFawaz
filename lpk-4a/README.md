# RESTful API - LPK 4A

## 1. Deskripsi Proyek

Proyek ini merupakan implementasi RESTful API sederhana menggunakan Node.js dan Express.js untuk mengelola data barang.

API ini menerapkan operasi CRUD (Create, Read, Update, Delete) dengan penyimpanan data sementara menggunakan array in-memory.

## 2. Teknologi yang Digunakan

- Node.js
- Express.js
- Nodemon
- Postman
- Git dan GitHub

## 3. Struktur Proyek

```text
lpk-4a/
├── node_modules/
├── package-lock.json
├── package.json
├── server.js
└── README.md
```

## 4. Cara Menjalankan Proyek

### Persyaratan

Pastikan Node.js dan NPM sudah terinstal pada komputer.

### Instalasi Dependensi

Buka terminal pada folder proyek, kemudian jalankan:

```bash
npm install
```

### Menjalankan Server

Jalankan perintah berikut:

```bash
npm run dev
```

Server berjalan pada alamat:

```text
http://localhost:3000
```

## 5. Dokumentasi Endpoint API

Base URL:

```text
http://localhost:3000/api/items
```

### A. GET Semua Data

- Method: GET
- Endpoint: `/api/items`
- Fungsi: Menampilkan seluruh data barang.
- Status Code: 200 OK.

Contoh response:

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
- Status Code: 200 OK jika data ditemukan.
- Status Code: 404 Not Found jika data tidak ditemukan.

Contoh request:

```http
GET /api/items/1
```

### C. POST Tambah Data

- Method: POST
- Endpoint: `/api/items`
- Fungsi: Menambahkan data barang baru.
- Status Code: 201 Created jika berhasil.
- Status Code: 400 Bad Request jika data wajib tidak diisi.

Contoh request body:

```json
{
  "nama": "Keyboard",
  "harga": 300000
}
```

### D. PUT Update Data

- Method: PUT
- Endpoint: `/api/items/:id`
- Fungsi: Memperbarui data barang berdasarkan ID.
- Status Code: 200 OK jika berhasil.
- Status Code: 404 Not Found jika data tidak ditemukan.

Contoh request body:

```json
{
  "harga": 7500000
}
```

### E. DELETE Hapus Data

- Method: DELETE
- Endpoint: `/api/items/:id`
- Fungsi: Menghapus data barang berdasarkan ID.
- Status Code: 200 OK jika berhasil.
- Status Code: 404 Not Found jika data tidak ditemukan.

Contoh request:

```http
DELETE /api/items/2
```

## 6. Pengujian API

Pengujian dilakukan menggunakan aplikasi Postman dengan beberapa skenario:

1. GET semua data barang.
2. GET data berdasarkan ID.
3. POST untuk menambahkan data barang.
4. PUT untuk memperbarui data barang.
5. DELETE untuk menghapus data barang.
6. Pengujian validasi data menggunakan status 400.
7. Pengujian data tidak ditemukan menggunakan status 404.

## 7. Penyimpanan Data

Data pada proyek ini disimpan menggunakan array in-memory.

Artinya, data hanya tersimpan sementara selama server berjalan. Data dapat kembali ke kondisi awal ketika server dimulai ulang.

## 8. Pengelolaan Repository

Proyek dikelola menggunakan Git dan disimpan pada repository GitHub.

Repository:

https://github.com/Fawazdefa/pbp-240511201-MuhammadFathulFawaz

