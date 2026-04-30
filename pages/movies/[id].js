import { useRouter } from 'next/router';
import Link from 'next/link';
import { getMovieById } from '../../lib/movies';

export default function MovieDetail({ movie }) {
  const router = useRouter();

  if (!movie) {
    return (
      <div className="container py-5">
        <p className="text-center">Film tidak ditemukan.</p>
        <div className="text-center">
          <Link href="/" className="btn btn-secondary">Kembali ke daftar</Link>
        </div>
      </div>
    );
  }

  const handleDelete = async () => {
    if (!confirm('Hapus film ini?')) return;
    const response = await fetch(`/api/movies/${movie.id}`, { method: 'DELETE' });
    if (response.ok) {
      router.push('/');
    }
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <Link href="/" className="navbar-brand">Sinema Jayakarta</Link>
          <div>
            <Link href="/" className="btn btn-outline-light me-2">Kembali</Link>
            <Link href={`/edit/${movie.id}`} className="btn btn-warning me-2">Edit</Link>
            <button onClick={handleDelete} className="btn btn-danger">Hapus</button>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="card shadow-sm mb-4">
          <img src={movie.cover} className="card-img-top movie-banner" alt={movie.judul} />
          <div className="card-body">
            <h1 className="card-title">{movie.judul}</h1>
            <p className="text-muted">Tahun: {movie.tahun_rilis} • Sutradara: {movie.sutradara} • Bahasa: {movie.bahasa}</p>
            <span className="badge bg-primary mb-3">Rating {movie.rating}</span>
            <h5>Sinopsis</h5>
            <p>{movie.sinopsis}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;
  const movie = getMovieById(id);
  return { props: { movie } };
}
