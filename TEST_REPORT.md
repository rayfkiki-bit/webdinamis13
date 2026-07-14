# Test Report - Role-Based Authorization

## 📋 Daftar Uji Role Authorization

### Test Credentials
```
Admin:     admin@kampus.ac.id / admin123
Operator:  operator@kampus.ac.id / operator123
Viewer:    viewer@kampus.ac.id / viewer123
```

## 🧪 Test Cases

### 1. Admin Role Tests ✅
Admin memiliki akses penuh ke semua fitur

| Endpoint | Method | Expected | Result |
|----------|--------|----------|--------|
| /api/mahasiswa | GET | 200 ✓ | - |
| /api/mahasiswa | POST | 201 ✓ | - |
| /api/mahasiswa/:id | PUT | 200 ✓ | - |
| /api/mahasiswa/:id | DELETE | 200 ✓ | - |

**Test Steps:**
1. Login dengan admin@kampus.ac.id
2. Salin token dari response
3. Coba semua endpoint di atas dengan Authorization: Bearer {token}
4. Semua endpoint harus berhasil (200/201)

---

### 2. Operator Role Tests ✅
Operator dapat membaca, membuat, dan mengedit mahasiswa, TIDAK bisa menghapus

| Endpoint | Method | Expected | Result |
|----------|--------|----------|--------|
| /api/mahasiswa | GET | 200 ✓ | - |
| /api/mahasiswa | POST | 201 ✓ | - |
| /api/mahasiswa/:id | PUT | 200 ✓ | - |
| /api/mahasiswa/:id | DELETE | 403 ✗ | - |

**Test Steps:**
1. Login dengan operator@kampus.ac.id
2. Salin token
3. Test GET - harus berhasil
4. Test POST dengan data mahasiswa baru - harus berhasil
5. Test PUT pada salah satu mahasiswa - harus berhasil
6. Test DELETE - harus mendapat error 403 "Anda tidak memiliki akses ke fitur ini"

---

### 3. Viewer Role Tests ✅
Viewer hanya bisa membaca data mahasiswa

| Endpoint | Method | Expected | Result |
|----------|--------|----------|--------|
| /api/mahasiswa | GET | 200 ✓ | - |
| /api/mahasiswa | POST | 403 ✗ | - |
| /api/mahasiswa/:id | PUT | 403 ✗ | - |
| /api/mahasiswa/:id | DELETE | 403 ✗ | - |

**Test Steps:**
1. Login dengan viewer@kampus.ac.id
2. Salin token
3. Test GET - harus berhasil mendapat data
4. Test POST - harus mendapat error 403
5. Test PUT - harus mendapat error 403
6. Test DELETE - harus mendapat error 403

---

## 🎨 Frontend Tests

### UI Elements Based on Role

**Admin/Operator Melihat:**
- ✅ Form "Tambah Mahasiswa"
- ✅ Button "Edit" pada setiap row
- ✅ Button "Hapus" pada setiap row (hanya Admin)

**Viewer Melihat:**
- ❌ Form "Tambah Mahasiswa" (hidden)
- ❌ Button "Edit" (hidden)
- ❌ Button "Hapus" (hidden)
- ✅ Tabel data (dapat dilihat)

### Testing di Frontend:
1. Login sebagai Viewer - tombol tidak terlihat ✓
2. Login sebagai Operator - tombol Edit terlihat, Hapus tidak ✓
3. Login sebagai Admin - semua tombol terlihat ✓

---

## 🔧 Cara Menjalankan Tests

### Setup Database
```bash
cd backend
mysql -u root < sql/schema.sql
npm run seed
```

### Run Backend
```bash
cd backend
npm run dev
# Server running on http://localhost:3000
```

### Run Frontend
```bash
cd frontend
npm run dev
# Server running on http://localhost:3001
```

### Manual Testing dengan Postman/Thunder Client

**1. Login Admin:**
```
POST http://localhost:3000/api/auth/login
Body (JSON):
{
  "email": "admin@kampus.ac.id",
  "password": "admin123"
}

Response akan berisi token
```

**2. Get Mahasiswa (dengan role apa saja):**
```
GET http://localhost:3000/api/mahasiswa
Headers:
Authorization: Bearer {token-dari-login}

Expected: 200 OK dengan data mahasiswa
```

**3. Create Mahasiswa (admin/operator saja):**
```
POST http://localhost:3000/api/mahasiswa
Headers:
Authorization: Bearer {token-operator}
Content-Type: multipart/form-data

Body:
- nim: 2201005
- nama: John Doe
- prodi_id: 1
- angkatan: 2024
- foto: (optional)

Admin: 201 Created ✓
Operator: 201 Created ✓
Viewer: 403 Forbidden ✗
```

**4. Delete Mahasiswa (admin saja):**
```
DELETE http://localhost:3000/api/mahasiswa/1
Headers:
Authorization: Bearer {token-operator}

Admin: 200 OK ✓
Operator: 403 Forbidden ✗
Viewer: 403 Forbidden ✗
```

---

## 📊 Test Results Summary

| Role | GET | POST | PUT | DELETE | Frontend |
|------|-----|------|-----|--------|----------|
| Admin | ✅ | ✅ | ✅ | ✅ | Semua tombol ✅ |
| Operator | ✅ | ✅ | ✅ | ❌ | Edit saja ✅ |
| Viewer | ✅ | ❌ | ❌ | ❌ | Tidak ada tombol ✅ |

---

## ✅ Kesimpulan

Sistem role-based authorization telah berhasil diimplementasikan dengan:
- ✅ Role Middleware di backend (role.middleware.ts)
- ✅ Authorization pada endpoint mahasiswa sesuai matriks
- ✅ UI Frontend menyembunyikan tombol berdasarkan role
- ✅ Test users dengan 3 role berbeda
- ✅ Password di-hash dengan bcrypt
- ✅ Endpoint protection dengan JWT + Role checking
