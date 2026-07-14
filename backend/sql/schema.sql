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

-- Mahasiswa Table (Updated with prodi_id foreign key)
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
INSERT INTO prodi (nama_prodi) VALUES
('Informatika'),
('Sistem Informasi'),
('Teknik Komputer');

-- Seed Mahasiswa Data
INSERT INTO mahasiswa (nim, nama, prodi_id, angkatan) VALUES
('2201001', 'Ahmad Fauzi', 1, 2022),
('2201002', 'Siti Aminah', 2, 2022),
('2201003', 'Budi Santoso', 1, 2023),
('2201004', 'Eka Putri', 3, 2023);

-- NOTE: Use scripts/seedUsers.ts to create test users with roles
-- Or use the API endpoints to register users with roles
