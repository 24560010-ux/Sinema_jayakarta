CREATE DATABASE IF NOT EXISTS sinema_jayakarta;
USE sinema_jayakarta;

CREATE TABLE IF NOT EXISTS movie (
  id_film INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  tahun_rilis YEAR,
  sutradara VARCHAR(255),
  sinopsis TEXT,
  rating DECIMAL(3,1),
  bahasa VARCHAR(100),
  cover VARCHAR(500),
  INDEX idx_movie_judul (judul),
  INDEX idx_movie_tahun_rilis (tahun_rilis),
  INDEX idx_movie_sutradara (sutradara),
  INDEX idx_movie_rating (rating),
  INDEX idx_movie_bahasa (bahasa),
  INDEX idx_movie_cover (cover),
  FULLTEXT INDEX idx_movie_sinopsis (sinopsis)
);
