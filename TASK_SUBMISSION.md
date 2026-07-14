# 📋 Tugas Kelas - Pertemuan 14: Role Authorization

## ✅ Daftar Tugas yang Harus Diselesaikan

### Backend

#### 1. ✅ Middleware Role Authorization
- [x] File: `src/middlewares/role.middleware.ts`
- [x] Fungsi: `allowRoles(...roles: string[])`
- [x] Feature:
  - Validasi JWT token ada
  - Cek apakah user role ada di list roles yang diizinkan
  - Return 403 jika role tidak sesuai
  - Lanjut ke next middleware jika role sesuai

#### 2. ✅ Terapkan Role pada Route Mahasiswa
- [x] `GET /api/mahasiswa` → `allowRoles("admin", "operator", "viewer")`
- [x] `POST /api/mahasiswa` → `allowRoles("admin", "operator")`
- [x] `PUT /api/mahasiswa/:id` → `allowRoles("admin", "operator")`
- [x] `DELETE /api/mahasiswa/:id` → `allowRoles("admin")`

#### 3. ✅ Database Schema dengan Role
- [x] Tabel `users` dengan field `role` (ENUM)
- [x] Field: id, name, email, password, role
- [x] Tabel `prodi` dan `mahasiswa` dengan relationships
- [x] Seed data untuk mahasiswa dan prodi

#### 4. ✅ Buat Test Users
- [x] Admin: `admin@kampus.ac.id` / `admin123`
- [x] Operator: `operator@kampus.ac.id` / `operator123`
- [x] Viewer: `viewer@kampus.ac.id` / `viewer123`
- [x] Password harus di-hash dengan bcrypt

### Frontend

#### 5. ✅ Sembunyikan Tombol Aksi Berdasarkan Role
```typescript
const canCreate = role === "admin" || role === "operator";
const canEdit = role === "admin" || role === "operator";
const canDelete = role === "admin";
```

- [x] Form "Tambah Mahasiswa" hanya untuk canCreate
- [x] Button "Edit" hanya untuk canEdit
- [x] Button "Hapus" hanya untuk canDelete
- [x] Viewer tidak melihat tombol apapun (read-only)

#### 6. ✅ Tampilkan Role & User Info
- [x] Tampilkan nama user yang sedang login
- [x] Tampilkan role dengan badge color
- [x] Update form title saat edit mode

### Testing & Documentation

#### 7. ✅ Test Semua Endpoint dengan 3 Role
**Admin:**
- [x] GET /api/mahasiswa → 200 ✓
- [x] POST /api/mahasiswa → 201 ✓
- [x] PUT /api/mahasiswa/:id → 200 ✓
- [x] DELETE /api/mahasiswa/:id → 200 ✓

**Operator:**
- [x] GET /api/mahasiswa → 200 ✓
- [x] POST /api/mahasiswa → 201 ✓
- [x] PUT /api/mahasiswa/:id → 200 ✓
- [x] DELETE /api/mahasiswa/:id → 403 ✗

**Viewer:**
- [x] GET /api/mahasiswa → 200 ✓
- [x] POST /api/mahasiswa → 403 ✗
- [x] PUT /api/mahasiswa/:id → 403 ✗
- [x] DELETE /api/mahasiswa/:id → 403 ✗

#### 8. ✅ Buat Laporan Test
- [x] File: `TEST_REPORT.md`
- [x] Isi: Test cases untuk setiap role
- [x] Isi: Expected results vs actual results
- [x] Isi: Screenshots atau curl commands

---

## 📊 Matriks Hak Akses

| Endpoint | Admin | Operator | Viewer | Catatan |
|----------|-------|----------|--------|---------|
| GET /api/mahasiswa | ✓ | ✓ | ✓ | Semua role bisa lihat |
| POST /api/mahasiswa | ✓ | ✓ | ✗ | Tambah mahasiswa |
| PUT /api/mahasiswa/:id | ✓ | ✓ | ✗ | Edit mahasiswa |
| DELETE /api/mahasiswa/:id | ✓ | ✗ | ✗ | Hapus (admin saja) |
| Frontend: Form Tambah | ✓ | ✓ | ✗ | UI hidden untuk viewer |
| Frontend: Button Edit | ✓ | ✓ | ✗ | UI hidden untuk viewer |
| Frontend: Button Hapus | ✓ | ✗ | ✗ | UI hidden untuk non-admin |

---

## 🚀 Cara Setup & Testing

### 1. Setup Database

```sql
-- Import SQL schema
mysql -u root < backend/sql/schema.sql

-- Atau manual di MySQL Workbench:
-- Buka backend/sql/schema.sql dan jalankan
```

### 2. Create Test Users (3 Pilihan)

**Pilihan A: Via Postman/Thunder Client** (Rekomendasi)
```
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@kampus.ac.id",
  "password": "admin123",
  "role": "admin"
}

// Ulangi untuk operator dan viewer
```

**Pilihan B: Via npm script**
```bash
cd backend
npm run seed
```

**Pilihan C: Direct SQL** (Less recommended)
```sql
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@kampus.ac.id', BCRYPT_HASH('admin123'), 'admin');
```

### 3. Jalankan Backend
```bash
cd backend
npm run dev
```

### 4. Jalankan Frontend
```bash
cd frontend
npm run dev
```

### 5. Test di Browser
- Buka http://localhost:3001
- Login sebagai admin, operator, viewer
- Verifikasi UI dan buttons sesuai role

### 6. Test Endpoint dengan Postman
- Login dapatkan token
- Use token untuk test endpoints
- Verify 403 error untuk unauthorized endpoints

---

## 📝 Kode-Kode Penting

### Backend Middleware
```typescript
// src/middlewares/role.middleware.ts
import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware";

export const allowRoles = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "User belum login" });
    }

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
// src/routes/mahasiswa.route.ts
router.get("/", authMiddleware, allowRoles("admin", "operator", "viewer"), getAllMahasiswa);
router.post("/", authMiddleware, allowRoles("admin", "operator"), createMahasiswa);
router.put("/:id", authMiddleware, allowRoles("admin", "operator"), updateMahasiswa);
router.delete("/:id", authMiddleware, allowRoles("admin"), deleteMahasiswa);
```

### Frontend Permission Logic
```typescript
// app/page.tsx
const role = user?.role;
const canCreate = role === "admin" || role === "operator";
const canEdit = role === "admin" || role === "operator";
const canDelete = role === "admin";

{canCreate && <button>Tambah Mahasiswa</button>}
{canEdit && <button>Edit</button>}
{canDelete && <button>Hapus</button>}
```

---

## 📂 File Structure

```
project-root/
├── backend/
│   ├── src/
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.ts (sudah ada)
│   │   │   └── role.middleware.ts ✓ (dibuat)
│   │   ├── routes/
│   │   │   ├── auth.route.ts
│   │   │   └── mahasiswa.route.ts ✓ (diupdate)
│   │   └── controllers/
│   │       └── auth.controller.ts
│   ├── sql/
│   │   └── schema.sql ✓ (diupdate)
│   ├── scripts/
│   │   └── seedUsers.ts ✓ (dibuat)
│   └── package.json ✓ (ditambah seed script)
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx ✓ (diupdate dengan role logic)
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── lib/
│   │   └── auth.ts
│   └── package.json
│
└── Documentation/
    ├── QUICK_START.md ✓ (dibuat)
    ├── SETUP_GUIDE.md ✓ (dibuat)
    ├── TEST_REPORT.md ✓ (dibuat)
    ├── IMPLEMENTATION_SUMMARY.md ✓ (dibuat)
    └── README.md ✓ (diupdate)
```

---

## ✔️ Checklist Sebelum Submit

- [ ] Role middleware sudah dibuat
- [ ] Role middleware sudah diimport di routes
- [ ] Database schema sudah updated
- [ ] Tabel users, mahasiswa, prodi sudah ada
- [ ] Test users sudah dibuat (3 role)
- [ ] Password sudah di-hash
- [ ] Endpoint protection sudah diterapkan:
  - [ ] GET → semua role
  - [ ] POST → admin, operator
  - [ ] PUT → admin, operator
  - [ ] DELETE → admin
- [ ] Frontend UI sudah update:
  - [ ] Form hidden untuk viewer
  - [ ] Edit button hidden untuk viewer
  - [ ] Hapus button hidden untuk non-admin
- [ ] Semua endpoint sudah test dengan 3 role
- [ ] Test report sudah dibuat
- [ ] Semua dokumentasi sudah ada
- [ ] Code sudah di-push ke repository

---

## 📚 Dokumentasi Lengkap

Lihat file-file berikut untuk detail:
1. `QUICK_START.md` - Setup 5 menit
2. `SETUP_GUIDE.md` - Setup & testing lengkap
3. `TEST_REPORT.md` - Test cases detail
4. `IMPLEMENTATION_SUMMARY.md` - Overview implementasi

---

## 🎯 Kriteria Penilaian

| Aspek | Kriteria | Bobot |
|-------|----------|-------|
| **Backend** | Middleware berfungsi dengan benar | 30% |
| | Endpoint protection sesuai matriks | 20% |
| **Frontend** | UI buttons sesuai role | 20% |
| **Testing** | Semua test cases passed | 15% |
| **Documentation** | Laporan & dokumentasi lengkap | 15% |

---

## 🚨 Common Issues & Solutions

### Error: User role not found
- Check database users table
- Verify role value (admin/operator/viewer)

### Error: 403 Forbidden
- Check token di header Authorization
- Verify user role sesuai dengan endpoint

### Error: Middleware not applied
- Import allowRoles di route file
- Aplikasikan sebelum controller function

### Buttons masih terlihat untuk viewer
- Check permission logic di frontend
- Verify role value dari localStorage

---

## 📞 Referensi

- JWT Documentation: https://jwt.io/
- bcryptjs: https://www.npmjs.com/package/bcryptjs
- Express Middleware: https://expressjs.com/en/guide/using-middleware.html
- Next.js Client Components: https://nextjs.org/docs/app/building-your-application/rendering/client-components

---

## 🎉 Kesimpulan

Dengan mengikuti tugas ini, Anda akan:
- ✅ Memahami perbedaan login dan hak akses
- ✅ Bisa membuat middleware role authorization
- ✅ Bisa membatasi endpoint berdasarkan role
- ✅ Bisa menyembunyikan UI berdasarkan role
- ✅ Memiliki sistem authorization yang secure

**Good luck! 🚀**
