const app = require('./movie');

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server berjalan pada http://localhost:${port}`);
});
