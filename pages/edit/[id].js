import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { getMovieById } from '../../lib/movies';

export default function EditMovie({ movie }) {
  const router = useRouter();
  const [form, setForm] = useState({
    judul: movie?.judul || '',
    tahun_rilis: movie?.tahun_rilis || '',
    sutradara: movie?.sutradara || '',
    sinopsis: movie?.sinopsis || '',
    rating: movie?.rating || '',
    bahasa: movie?.bahasa || '',
    cover: movie?.cover || ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`/api/movies/${movie.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        tahun_rilis: Number(form.tahun_rilis) || 0,
        rating: Number(form.rating) || 0
      })
    });
    if (response.ok) {
      router.push(`/movies/${movie.id}`);
    } else {
      const data = await response.json();
      setError(data.message || 'Terjadi kesalahan saat menyimpan film.');
    }
  };

  if (!movie) {
    return (
      <div className="container py-5 text-center">
        <p>Film tidak ditemukan.</p>
        <Link href="/" className="btn btn-secondary">Kembali</Link>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <Link href="/" className="navbar-brand">Sinema Jayakarta</Link>
          <div>
            <Link href={`/movies/${movie.id}`} className="btn btn-outline-light">Kembali</Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Edit Film</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="row gy-3">
                <div className="col-md-6">
                  <label className="form-label">Judul</label>
                  <input name="judul" className="form-control" value={form.judul} onChange={handleChange} />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Tahun Rilis</label>
                  <input name="tahun_rilis" type="number" className="form-control" value={form.tahun_rilis} onChange={handleChange} />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Rating</label>
                  <input name="rating" type="number" step="0.1" className="form-control" value={form.rating} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Sutradara</label>
                  <input name="sutradara" className="form-control" value={form.sutradara} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Bahasa</label>
                  <input name="bahasa" className="form-control" value={form.bahasa} onChange={handleChange} />
                </div>
                <div className="col-12">
                  <label className="form-label">URL Cover</label>
                  <input name="cover" className="form-control" value={form.cover} onChange={handleChange} />
                </div>
                <div className="col-12">
                  <label className="form-label">Sinopsis</label>
                  <textarea name="sinopsis" rows="5" className="form-control" value={form.sinopsis} onChange={handleChange}></textarea>
                </div>
              </div>
              <div className="mt-4">
                <button className="btn btn-primary">Simpan Perubahan</button>
              </div>
            </form>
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
