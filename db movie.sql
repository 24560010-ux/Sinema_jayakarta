-- Membuat database baru
CREATE DATABASE sinema_jayakarta;

-- Menggunakan database yang baru dibuat
USE sinema_jayakarta;

-- Membuat tabel movie
CREATE TABLE movie (
    id_film INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    tahun_rilis YEAR,
    sutradara VARCHAR(255),
    sinopsis TEXT,
    rating DECIMAL(2,1),
    bahasa VARCHAR(50),
    cover VARCHAR(500)
);

-- Menambahkan index untuk kemungkinan pencarian di semua kolom
CREATE INDEX idx_judul ON movie (judul);
CREATE INDEX idx_tahun_rilis ON movie (tahun_rilis);
CREATE INDEX idx_sutradara ON movie (sutradara);
CREATE FULLTEXT INDEX idx_sinopsis ON movie (sinopsis);
CREATE INDEX idx_rating ON movie (rating);
CREATE INDEX idx_bahasa ON movie (bahasa);
CREATE INDEX idx_cover ON movie (cover);