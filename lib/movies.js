import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'movies.json');

function readMovies() {
  const raw = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(raw || '[]');
}

function writeMovies(movies) {
  fs.writeFileSync(dataPath, JSON.stringify(movies, null, 2), 'utf8');
}

export function getMovies() {
  return readMovies();
}

export function getMovieById(id) {
  const movies = readMovies();
  return movies.find((movie) => movie.id === Number(id)) || null;
}

export function addMovie(movie) {
  const movies = readMovies();
  const nextId = movies.length ? Math.max(...movies.map((item) => item.id)) + 1 : 1;
  const newMovie = { id: nextId, ...movie };
  movies.push(newMovie);
  writeMovies(movies);
  return newMovie;
}

export function updateMovie(id, update) {
  const movies = readMovies();
  const index = movies.findIndex((movie) => movie.id === Number(id));
  if (index === -1) return null;
  movies[index] = { ...movies[index], ...update, id: Number(id) };
  writeMovies(movies);
  return movies[index];
}

export function deleteMovie(id) {
  const movies = readMovies();
  const index = movies.findIndex((movie) => movie.id === Number(id));
  if (index === -1) return false;
  movies.splice(index, 1);
  writeMovies(movies);
  return true;
}
