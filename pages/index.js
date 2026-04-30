import Link from 'next/link';
import { getMovies } from '../lib/movies';

export default function Home({ movies }) {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <Link href="/" className="navbar-brand">Sinema Jayakarta</Link>
          <div>
            <Link href="/add" className="btn btn-outline-light">Tambah Film</Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="row mb-4">
          <div className="col-12 text-center">
            <h1 className="display-6">Katalog Film</h1>
            <p className="text-muted">Lihat detail, sinopsis, serta kelola daftar film lokal Anda.</p>
          </div>
        </div>

        <div className="row gy-4">
          {movies.map((movie) => (
            <div key={movie.id} className="col-12 col-md-6 col-xl-4">
              <div className="card movie-card shadow-sm h-100">
                <img src={movie.cover} className="card-img-top" alt={movie.judul} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{movie.judul}</h5>
                  <p className="card-text text-muted mb-2">{movie.tahun_rilis} • {movie.bahasa}</p>
                  <p className="card-text flex-grow-1">{movie.sinopsis.slice(0, 100)}...</p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="badge bg-primary">Rating {movie.rating}</span>
                    <Link href={`/movies/${movie.id}`} className="btn btn-sm btn-secondary">Detail</Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  const movies = getMovies();
  return { props: { movies } };
}
