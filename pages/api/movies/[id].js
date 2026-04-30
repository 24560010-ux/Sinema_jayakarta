import { getMovieById, updateMovie, deleteMovie } from '../../../lib/movies';

export default function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    const movie = getMovieById(id);
    if (!movie) return res.status(404).json({ message: 'Film tidak ditemukan.' });
    return res.status(200).json(movie);
  }

  if (req.method === 'PUT') {
    const { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover } = req.body;
    const movie = updateMovie(id, { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover });
    if (!movie) return res.status(404).json({ message: 'Film tidak ditemukan.' });
    return res.status(200).json(movie);
  }

  if (req.method === 'DELETE') {
    const deleted = deleteMovie(id);
    if (!deleted) return res.status(404).json({ message: 'Film tidak ditemukan.' });
    return res.status(204).end();
  }

  res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
