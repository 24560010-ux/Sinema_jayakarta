const express = require('express');
const db = require('./koneksi database.js');

const app = express();
const port = process.env.PORT || 3000;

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
    const { judul, sutradara } = req.query;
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

    if (conditions.length === 0) {
      return res.status(400).json({ error: 'Sediakan minimal query parameter judul atau sutradara' });
    }

    const query = `SELECT * FROM movie WHERE ${conditions.join(' OR ')}`;
    const [rows] = await db.execute(query, values);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mencari data movie' });
  }
});

app.post('/movies', async (req, res) => {
  try {
    const { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa } = req.body;

    if (!judul) {
      return res.status(400).json({ error: 'Field judul wajib diisi' });
    }

    const [result] = await db.execute(
      'INSERT INTO movie (judul, tahun_rilis, sutradara, sinopsis, rating, bahasa) VALUES (?, ?, ?, ?, ?, ?)',
      [judul, tahun_rilis || null, sutradara || null, sinopsis || null, rating || null, bahasa || null]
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
    const { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa } = req.body;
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

app.listen(port, () => {
  console.log(`Server berjalan pada http://localhost:${port}`);
});
