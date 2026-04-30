import { getMovies, addMovie } from '../../../lib/movies';

export default function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json(getMovies());
  }

  if (req.method === 'POST') {
    const { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover } = req.body;
    if (!judul || !cover) {
      return res.status(400).json({ message: 'Judul dan cover wajib diisi.' });
    }
    const newMovie = addMovie({ judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover });
    return res.status(201).json(newMovie);
  }

  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
