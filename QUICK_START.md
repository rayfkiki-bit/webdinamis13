# 🔧 Quick Start - Role Authorization Implementation

## Langkah Cepat (5 Menit)

### 1️⃣ Setup Database (PENTING!)

Buka MySQL Workbench atau MySQL Command Line Client:

```sql
-- Copy-paste seluruh script ini ke MySQL
CREATE DATABASE IF NOT EXISTS mahasiswa_db;
USE mahasiswa_db;

-- Users Table with Role-Based Access
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'operator', 'viewer') NOT NULL DEFAULT 'viewer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Program Studi Table
CREATE TABLE IF NOT EXISTS prodi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_prodi VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Mahasiswa Table
CREATE TABLE IF NOT EXISTS mahasiswa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nim VARCHAR(20) NOT NULL UNIQUE,
  nama VARCHAR(255) NOT NULL,
  prodi_id INT,
  angkatan INT NOT NULL,
  foto VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (prodi_id) REFERENCES prodi(id) ON DELETE SET NULL
);

-- Seed Program Studi
INSERT INTO prodi (nama_prodi) VALUES ('Informatika'), ('Sistem Informasi'), ('Teknik Komputer');

-- Seed Mahasiswa Data
INSERT INTO mahasiswa (nim, nama, prodi_id, angkatan) VALUES
('2201001', 'Ahmad Fauzi', 1, 2022),
('2201002', 'Siti Aminah', 2, 2022),
('2201003', 'Budi Santoso', 1, 2023),
('2201004', 'Eka Putri', 3, 2023);

-- Create Users (Password hashing will be done via seed script)
-- For now, we'll create them empty and fill via API
```

### 2️⃣ Create Test Users via API

**Gunakan Postman/Thunder Client:**

Register Admin:
```
POST http://localhost:3000/api/auth/register
{
  "name": "Admin User",
  "email": "admin@kampus.ac.id",
  "password": "admin123",
  "role": "admin"
}
```

Register Operator:
```
POST http://localhost:3000/api/auth/register
{
  "name": "Operator User",
  "email": "operator@kampus.ac.id",
  "password": "operator123",
  "role": "operator"
}
```

Register Viewer:
```
POST http://localhost:3000/api/auth/register
{
  "name": "Viewer User",
  "email": "viewer@kampus.ac.id",
  "password": "viewer123",
  "role": "viewer"
}
```

### 3️⃣ Start Backend & Frontend

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 4️⃣ Test di Browser

Buka: http://localhost:3001

Test dengan 3 user berbeda:
- Admin: Lihat semua tombol ✅
- Operator: Lihat tombol Edit saja ✅
- Viewer: Tidak ada tombol ✅

---

## 📌 Test Credentials

```
Admin:
  Email: admin@kampus.ac.id
  Password: admin123

Operator:
  Email: operator@kampus.ac.id
  Password: operator123

Viewer:
  Email: viewer@kampus.ac.id
  Password: viewer123
```

---

## ✅ File-File Penting

| File | Fungsi |
|------|--------|
| `backend/src/middlewares/role.middleware.ts` | Role authorization middleware |
| `backend/src/routes/mahasiswa.route.ts` | Endpoint dengan role protection |
| `backend/sql/schema.sql` | Database schema |
| `backend/scripts/seedUsers.ts` | Seed users script (optional) |
| `frontend/app/page.tsx` | Enhanced UI dengan role checking |
| `SETUP_GUIDE.md` | Lengkap setup guide |
| `TEST_REPORT.md` | Test documentation |
| `IMPLEMENTATION_SUMMARY.md` | Summary implementasi |

---

## 🚨 Jika Ada Error

### Error: Connect to Database
- Pastikan MySQL running
- Cek username/password di `.env`
- Cek database sudah dibuat

### Error: Role middleware not found
- File `src/middlewares/role.middleware.ts` sudah ada
- Routes sudah import dan menggunakan `allowRoles`

### Error: Upload folder not found
```bash
mkdir -p backend/uploads/mahasiswa
```

### Port sudah terpakai
Cek ports 3000 dan 3001 tidak digunakan aplikasi lain

---

## 📊 Role Permissions Summary

| Endpoint | Admin | Operator | Viewer |
|----------|-------|----------|--------|
| View Data | ✅ | ✅ | ✅ |
| Create | ✅ | ✅ | ❌ |
| Edit | ✅ | ✅ | ❌ |
| Delete | ✅ | ❌ | ❌ |

---

## 🎯 Verifikasi

- [ ] Database sudah dibuat (mahasiswa_db)
- [ ] 3 tables sudah ada (users, mahasiswa, prodi)
- [ ] Backend running di port 3000
- [ ] Frontend running di port 3001
- [ ] Bisa login dengan 3 role berbeda
- [ ] UI buttons sesuai role
- [ ] Endpoint authorization working

---

## 📚 Dokumentasi Lengkap

Lihat file:
- `SETUP_GUIDE.md` - Setup step-by-step
- `TEST_REPORT.md` - Test cases detil
- `IMPLEMENTATION_SUMMARY.md` - Overview implementasi

---

**READY TO GO!** 🚀
