# PRD — Tobat Demo Shop Rilis 1: Login, Katalog Produk, dan Pencarian

| | |
|---|---|
| **Produk** | Tobat Demo Shop (web) |
| **Rilis** | R1 |
| **Status** | Siap diuji QA |
| **Pemilik** | Product (PM) |
| **Target rilis** | Setelah QA memberi keputusan Go |

## 1. Latar belakang

Tobat Demo Shop adalah toko online sederhana. Rilis pertama menyiapkan fondasi: pengguna bisa masuk dengan akun, melihat katalog produk, mencari produk, dan membuka detail produk. Keranjang dan checkout **belum** termasuk rilis ini (direncanakan R2).

## 2. Tujuan

- Pengguna terdaftar bisa masuk dan keluar dengan aman.
- Akun yang dikunci tidak bisa memakai toko.
- Pengguna bisa menemukan produk dengan cepat lewat daftar, urutan, dan pencarian.

## 3. Di luar cakupan (out of scope)

- Pendaftaran akun baru dan lupa password.
- Keranjang, checkout, dan pembayaran (R2).
- Panel admin (R3).
- Tampilan khusus aplikasi mobile native (web responsif tetap berlaku).

## 4. Akun yang tersedia

| Username | Password | Kondisi |
|---|---|---|
| `qa_user` | `Demo123!` | Akun aktif |
| `locked_user` | `Demo123!` | Akun dikunci |

## 5. Kebutuhan fungsional

### 5.1 Login dan sesi

| ID | Kebutuhan | Kriteria penerimaan |
|---|---|---|
| REQ-01 | Pengguna dengan akun aktif bisa masuk. | Mengisi username `qa_user` dan password yang benar lalu menekan **Sign in** membawa pengguna ke halaman **Products**, dan header menampilkan "Signed in as QA User". |
| REQ-02 | Username dan password wajib diisi. | Menekan **Sign in** dengan kedua field kosong menampilkan pesan "Username and password are required."; hanya username kosong → "Username is required."; hanya password kosong → "Password is required.". Pengguna tetap di halaman login. |
| REQ-03 | Kombinasi username/password yang salah ditolak. | Menampilkan pesan "Username and password do not match any account." dan pengguna tetap di halaman login. |
| REQ-04 | Akun yang dikunci tidak boleh memakai toko. | Login dengan `locked_user` menampilkan pesan "Sorry, this account has been locked. Please contact support.", pengguna tetap di halaman login, dan **tidak** bisa membuka halaman Products maupun detail produk dengan cara apa pun. |
| REQ-05 | Pengguna bisa keluar (logout). | Menekan **Log out** di header membawa pengguna kembali ke halaman login; setelah itu membuka halaman Products langsung (lewat URL) mengarahkan kembali ke halaman login. |
| REQ-06 | Halaman toko hanya untuk pengguna yang sudah masuk. | Membuka halaman Products atau detail produk tanpa sesi mengarahkan ke halaman login. |
| REQ-07 | Pengguna yang sudah masuk tidak perlu login ulang. | Membuka halaman login saat sesi masih aktif langsung membawa pengguna ke halaman Products. |

### 5.2 Katalog produk

| ID | Kebutuhan | Kriteria penerimaan |
|---|---|---|
| REQ-08 | Halaman Products menampilkan seluruh katalog. | Delapan produk tampil, masing-masing dengan nama dan harga dalam format dolar dua desimal (contoh: `$49.00`). Jumlah produk ditampilkan ("8 products"). |
| REQ-09 | Produk bisa diurutkan berdasarkan nama. | Pilihan **Name (A to Z)** (bawaan) dan **Name (Z to A)** mengurutkan produk sesuai abjad nama. |
| REQ-10 | Produk bisa diurutkan berdasarkan harga. | **Price (low to high)** mengurutkan dari harga termurah ke termahal berdasarkan **nilai** harga; **Price (high to low)** sebaliknya. Contoh: $9.99 tampil sebelum $12.00, dan $129.00 tampil paling akhir pada urutan low to high. |
| REQ-11 | Pengguna bisa membuka detail produk. | Mengklik nama produk membuka halaman detail berisi nama, harga, dan deskripsi produk tersebut, serta tautan **Back to products**. |
| REQ-12 | Detail produk yang tidak ada ditangani dengan baik. | Membuka halaman detail dengan ID yang tidak ada menampilkan pesan "Product not found. It may have been removed." tanpa error halaman. |

### 5.3 Pencarian

| ID | Kebutuhan | Kriteria penerimaan |
|---|---|---|
| REQ-13 | Pengguna bisa mencari produk berdasarkan nama. | Mengetik sebagian nama produk di kolom **Search products** langsung menyaring daftar ke produk yang namanya mengandung kata tersebut, dan jumlah produk ikut diperbarui. |
| REQ-14 | Pencarian tidak membedakan huruf besar dan kecil. | "backpack", "Backpack", dan "BACKPACK" memberikan hasil yang sama (Canvas Backpack). |
| REQ-15 | Pencarian tanpa hasil memberi tahu pengguna. | Kata kunci yang tidak cocok dengan produk mana pun menampilkan pesan `No products match "<kata kunci>".` dan jumlah "0 products". |

## 6. Kebutuhan non-fungsional

- Halaman bisa dipakai di layar ponsel (lebar 390 px) tanpa geser horizontal.
- Semua field form punya label yang bisa dibaca screen reader.
