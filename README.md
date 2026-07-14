# Aplikasi CRUD Mahasiswa dengan Role-Based Authorization

Proyek ini adalah aplikasi manajemen data mahasiswa yang menghubungkan Frontend Next.js dengan Backend Express.js dan Database.

## 🎯 Fitur Utama

- ✅ **CRUD Mahasiswa** - Create, Read, Update, Delete
- ✅ **Role-Based Authorization** - Admin, Operator, Viewer
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Password Hashing** - bcrypt for security
- ✅ **File Upload** - Foto mahasiswa
- ✅ **Role-Based UI** - UI menyesuaikan dengan role

## 📚 Pertemuan 14: Role Authorization

Implementasi lengkap sistem authorization dengan 3 role:
- **Admin**: Full access (CRUD semua, manage users)
- **Operator**: Create & Edit (tidak bisa Delete)
- **Viewer**: Read-only

### 📖 Dokumentasi

1. **[QUICK_START.md](./QUICK_START.md)** ⚡ - Setup 5 menit
2. **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** 📚 - Setup lengkap & testing
3. **[TEST_REPORT.md](./TEST_REPORT.md)** 🧪 - Test cases detail
4. **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** 📋 - Overview implementasi

## Teknologi yang Digunakan
- **Frontend:** Next.js, Tailwind CSS, TypeScript
- **Backend:** Express.js, TypeScript, MySQL
- **Database:** MySQL
- **Authentication:** JWT (JSON Web Token)
- **Password:** bcryptjs

## Cara Menjalankan Aplikasi

### 1. Backend
- Buka terminal baru dan masuk ke folder backend:
```bash
  cd backend