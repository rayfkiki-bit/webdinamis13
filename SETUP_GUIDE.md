# 📚 Role-Based Authorization Setup Guide

## Daftar Isi
- [Prasyarat](#prasyarat)
- [Langkah 1: Database Setup](#langkah-1-database-setup)
- [Langkah 2: Create Test Users](#langkah-2-create-test-users)
- [Langkah 3: Menjalankan Aplikasi](#langkah-3-menjalankan-aplikasi)
- [Langkah 4: Testing](#langkah-4-testing)

---

## Prasyarat

Pastikan sudah installed:
- Node.js v16+ 
- MySQL/MariaDB
- Postman atau Thunder Client (untuk API testing)

---

## Langkah 1: Database Setup

### 1.1 Import Schema
Buka terminal di folder `backend` dan jalankan:

```bash
mysql -u root -p < sql/schema.sql
```

Jika password MySQL kosong:
```bash
mysql -u root < sql/schema.sql
```

Ini akan membuat:
- Database: `mahasiswa_db`
- Tables: `users`, `mahasiswa`, `prodi`
- Seed data untuk mahasiswa dan prodi

### 1.2 Verifikasi Database
```bash
mysql -u root
USE mahasiswa_db;
SHOW TABLES;
SELECT * FROM prodi;
SELECT * FROM mahasiswa;
```

---

## Langkah 2: Create Test Users

### 2.1 Install Dependencies (jika belum)
```bash
cd backend
npm install
```

### 2.2 Jalankan Seed Script
```bash
npm run seed
```

Output yang diharapkan:
```
🌱 Starting user seeding...
✅ User seeding completed successfully!

📝 Test Credentials:
├─ Admin: admin@kampus.ac.id / admin123
├─ Operator: operator@kampus.ac.id / operator123
└─ Viewer: viewer@kampus.ac.id / viewer123
```

### 2.3 Verifikasi Users
```bash
mysql -u root
USE mahasiswa_db;
SELECT email, role FROM users;
```

Hasilnya:
```
+-------------------------+----------+
| email                   | role     |
+-------------------------+----------+
| admin@kampus.ac.id      | admin    |
| operator@kampus.ac.id   | operator |
| viewer@kampus.ac.id     | viewer   |
+-------------------------+----------+
```

---

## Langkah 3: Menjalankan Aplikasi

### 3.1 Terminal 1: Backend Server

```bash
cd backend
npm run dev
```

Output:
```
✓ Ready in XXXms
listening on port 3000
```

Backend running di: `http://localhost:3000`

### 3.2 Terminal 2: Frontend Server

```bash
cd frontend
npm run dev
```

Output:
```
▲ Next.js 16.2.9
- Local:         http://localhost:3001
- Network:       http://192.168.X.X:3001
✓ Ready in XXXms
```

Frontend running di: `http://localhost:3001`

---

## Langkah 4: Testing

### 4.1 Testing via Frontend

1. **Buka browser:** http://localhost:3001
2. **Login sebagai Admin:**
   - Email: `admin@kampus.ac.id`
   - Password: `admin123`
   - Expected: Melihat semua tombol (Tambah, Edit, Hapus)

3. **Logout dan login sebagai Operator:**
   - Email: `operator@kampus.ac.id`
   - Password: `operator123`
   - Expected: Melihat tombol Tambah dan Edit, TIDAK ada Hapus

4. **Logout dan login sebagai Viewer:**
   - Email: `viewer@kampus.ac.id`
   - Password: `viewer123`
   - Expected: TIDAK ada tombol apapun, hanya bisa lihat data

### 4.2 Testing via Postman/Thunder Client

#### 4.2.1 Login Admin
```
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@kampus.ac.id",
  "password": "admin123"
}
```

Response:
```json
{
  "message": "Login berhasil",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@kampus.ac.id",
    "role": "admin"
  }
}
```

#### 4.2.2 GET Mahasiswa (All Roles)
```
GET http://localhost:3000/api/mahasiswa
Headers:
Authorization: Bearer {token-dari-login}
```

Expected: **200 OK** dengan data mahasiswa untuk semua role

#### 4.2.3 POST Mahasiswa (Admin & Operator)
```
POST http://localhost:3000/api/mahasiswa
Headers:
Authorization: Bearer {token-dari-login}
Content-Type: multipart/form-data

Body:
- nim: 2201099
- nama: Test User
- prodi_id: 1
- angkatan: 2024
- foto: (optional)
```

**Admin:** 201 Created ✅
**Operator:** 201 Created ✅
**Viewer:** 403 Forbidden ❌

#### 4.2.4 PUT Mahasiswa (Admin & Operator)
```
PUT http://localhost:3000/api/mahasiswa/1
Headers:
Authorization: Bearer {token-dari-login}
Content-Type: multipart/form-data

Body:
- nim: 2201001 (updated)
- nama: Ahmad Fauzi (updated)
- prodi_id: 2
- angkatan: 2023
```

**Admin:** 200 OK ✅
**Operator:** 200 OK ✅
**Viewer:** 403 Forbidden ❌

#### 4.2.5 DELETE Mahasiswa (Admin Only)
```
DELETE http://localhost:3000/api/mahasiswa/1
Headers:
Authorization: Bearer {token-dari-login}
```

**Admin:** 200 OK ✅
**Operator:** 403 Forbidden ❌
**Viewer:** 403 Forbidden ❌

---

## 📊 Expected Test Results

| Role | GET | POST | PUT | DELETE | Frontend |
|------|-----|------|-----|--------|----------|
| **Admin** | ✅ 200 | ✅ 201 | ✅ 200 | ✅ 200 | Semua tombol |
| **Operator** | ✅ 200 | ✅ 201 | ✅ 200 | ❌ 403 | Tombol Edit saja |
| **Viewer** | ✅ 200 | ❌ 403 | ❌ 403 | ❌ 403 | Tidak ada tombol |

---

## 🔍 Error Codes

| Code | Meaning | Solution |
|------|---------|----------|
| 401 | Token tidak ditemukan/invalid | Login ulang, cek JWT_SECRET |
| 403 | Role tidak memiliki akses | Gunakan role yang tepat |
| 404 | Data tidak ditemukan | Cek ID yang digunakan |
| 500 | Server error | Cek backend logs |

---

## 🚀 Troubleshooting

### Database tidak bisa connect
```
Error: ER_ACCESS_DENIED_FOR_USER
```
**Solution:** Cek username/password MySQL, jalankan `npm run seed` lagi

### Token error saat login
```
Error: Token tidak valid atau sudah kadaluarsa
```
**Solution:** Cek JWT_SECRET di .env file, harus sama di backend

### File upload error (foto)
```
Error: ENOENT: no such file or directory, open 'uploads/mahasiswa'
```
**Solution:** 
```bash
mkdir -p backend/uploads/mahasiswa
```

### Port sudah digunakan
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# atau
netstat -ano | findstr :3000
taskkill /PID {PID} /F
```

---

## ✅ Checklist

- [ ] Database schema sudah di-import
- [ ] Test users sudah di-seed
- [ ] Backend server running di port 3000
- [ ] Frontend server running di port 3001
- [ ] Bisa login dengan 3 role berbeda
- [ ] Endpoint authorization working correctly
- [ ] UI buttons menyembunyikan/menampilkan sesuai role
- [ ] DELETE endpoint hanya bisa diakses admin
- [ ] Semua test cases passed

---

## 📝 Struktur Role Authorization

### Backend (Role Middleware)
```typescript
// src/middlewares/role.middleware.ts
export const allowRoles = (...roles: string[]) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Anda tidak memiliki akses ke fitur ini"
      });
    }
    next();
  };
};
```

### Route Protection
```typescript
// GET - semua role
router.get("/", allowRoles("admin", "operator", "viewer"), ...)

// POST - admin & operator
router.post("/", allowRoles("admin", "operator"), ...)

// PUT - admin & operator
router.put("/:id", allowRoles("admin", "operator"), ...)

// DELETE - admin saja
router.delete("/:id", allowRoles("admin"), ...)
```

### Frontend Permission Checks
```typescript
const canCreate = role === "admin" || role === "operator";
const canEdit = role === "admin" || role === "operator";
const canDelete = role === "admin";

{canCreate && <button>Tambah</button>}
{canEdit && <button>Edit</button>}
{canDelete && <button>Hapus</button>}
```

---

## 🎯 Kesimpulan

Implementasi Role-Based Authorization sudah selesai dengan:
- ✅ 3 role: Admin, Operator, Viewer
- ✅ Middleware protection di backend
- ✅ UI filtering di frontend
- ✅ Password hashing dengan bcrypt
- ✅ JWT token validation
- ✅ Complete test coverage

Semua requirement dari Pertemuan 14 sudah terpenuhi! 🎉
