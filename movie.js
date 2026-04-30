const express = require('express');
const db = require('./koneksi database.js');

const app = express();
app.use(express.json());

app.get('/movies', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM movie');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengambil data movie' });
  }
});

app.get('/movies/search', async (req, res) => {
  try {
    const { judul, sutradara, cover } = req.query;
    const conditions = [];
    const values = [];

    if (judul) {
      conditions.push('judul LIKE ?');
      values.push(`%${judul}%`);
    }
    if (sutradara) {
      conditions.push('sutradara LIKE ?');
      values.push(`%${sutradara}%`);
    }
    if (cover) {
      conditions.push('cover LIKE ?');
      values.push(`%${cover}%`);
    }

    if (conditions.length === 0) {
      return res.status(400).json({ error: 'Sediakan minimal query parameter judul, sutradara, atau cover' });
    }

    const query = `SELECT * FROM movie WHERE ${conditions.join(' OR ')}`;
    const [rows] = await db.execute(query, values);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mencari data movie' });
  }
});

app.get('/movies/:id_film', async (req, res) => {
  try {
    const { id_film } = req.params;

    const [rows] = await db.execute(
      'SELECT * FROM movie WHERE id_film = ?',
      [id_film]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Data movie tidak ditemukan' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengambil data movie' });
  }
});
app.post('/movies', async (req, res) => {
  try {
    const { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover } = req.body;

    if (!judul) {
      return res.status(400).json({ error: 'Field judul wajib diisi' });
    }

    const [result] = await db.execute(
      'INSERT INTO movie (judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [judul, tahun_rilis || null, sutradara || null, sinopsis || null, rating || null, bahasa || null, cover || null]
    );

    res.status(201).json({ id_film: result.insertId, message: 'Data movie berhasil ditambahkan' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal menambahkan data movie' });
  }
});

app.put('/movies/:id_film', async (req, res) => {
  try {
    const { id_film } = req.params;
    const { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover } = req.body;
    const updates = [];
    const values = [];

    if (judul !== undefined) {
      updates.push('judul = ?');
      values.push(judul);
    }
    if (tahun_rilis !== undefined) {
      updates.push('tahun_rilis = ?');
      values.push(tahun_rilis);
    }
    if (sutradara !== undefined) {
      updates.push('sutradara = ?');
      values.push(sutradara);
    }
    if (sinopsis !== undefined) {
      updates.push('sinopsis = ?');
      values.push(sinopsis);
    }
    if (rating !== undefined) {
      updates.push('rating = ?');
      values.push(rating);
    }
    if (bahasa !== undefined) {
      updates.push('bahasa = ?');
      values.push(bahasa);
    }
    if (cover !== undefined) {
      updates.push('cover = ?');
      values.push(cover);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'Tidak ada field yang diupdate' });
    }

    values.push(id_film);
    const query = `UPDATE movie SET ${updates.join(', ')} WHERE id_film = ?`;
    const [result] = await db.execute(query, values);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Data movie tidak ditemukan' });
    }

    res.json({ message: 'Data movie berhasil diupdate' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengupdate data movie' });
  }
});

app.delete('/movies/:id_film', async (req, res) => {
  try {
    const { id_film } = req.params;
    const [result] = await db.execute('DELETE FROM movie WHERE id_film = ?', [id_film]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Data movie tidak ditemukan' });
    }

    res.json({ message: 'Data movie berhasil dihapus' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal menghapus data movie' });
  }
});

module.exports = app;
