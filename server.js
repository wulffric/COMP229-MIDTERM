const express = require('express');
const app = express();

app.use(express.json()); // to parse JSON bodies

// Starter game library (5 games)
let games = [
  { title: 'Zelda: Breath of the Wild', genre: 'Action-adventure', platform: 'Switch', year: 2017, developer: 'Nintendo' },
  { title: 'God of War', genre: 'Action', platform: 'PS4', year: 2018, developer: 'Santa Monica Studio' },
  { title: 'Minecraft', genre: 'Sandbox', platform: 'PC', year: 2011, developer: 'Mojang' },
  { title: 'Among Us', genre: 'Party', platform: 'PC', year: 2018, developer: 'InnerSloth' },
  { title: 'Cyberpunk 2077', genre: 'RPG', platform: 'PC', year: 2020, developer: 'CD Projekt' }
];

// Personalized games for Student ID ending in 9 → 2 indie games
games.push(
  { title: 'Hollow Knight', genre: 'Metroidvania', platform: 'PC', year: 2017, developer: 'Team Cherry' },
  { title: 'Stardew Valley', genre: 'Simulation', platform: 'PC', year: 2016, developer: 'ConcernedApe' }
);

// 1️⃣ GET all games
app.get('/api/games', (req, res) => {
  res.json(games);
});

// 2️⃣ GET games by genre
app.get('/api/games/filter', (req, res) => {
  const { genre } = req.query;
  if (!genre) {
    return res.status(400).json({ error: 'Genre required' });
  }
  const filtered = games.filter(g => g.genre.toLowerCase() === genre.toLowerCase());
  res.json(filtered);
});

// 3️⃣ GET game by ID
app.get('/api/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id) || id < 0 || id >= games.length) {
    return res.status(404).json({ error: 'Game not found' });
  }
  res.json(games[id]);
});

// 4️⃣ POST a new game
app.post('/api/games', (req, res) => {
  const { title, genre, platform, year, developer } = req.body;
  if (!title || !genre || !platform || !year || !developer) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  const newGame = { title, genre, platform, year, developer };
  games.push(newGame);
  res.status(201).json(newGame);
});

// 5️⃣ PUT – Update a game by ID
app.put('/api/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id) || id < 0 || id >= games.length) {
    return res.status(404).json({ error: 'Game not found' });
  }

  const { title, genre, platform, year, developer } = req.body;
  if (!title || !genre || !platform || !year || !developer) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  games[id] = { title, genre, platform, year, developer };
  res.json(games[id]);
});

// 6️⃣ DELETE – Remove a game by ID
app.delete('/api/games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id) || id < 0 || id >= games.length) {
    return res.status(404).json({ error: 'Game not found' });
  }

  const deletedGame = games.splice(id, 1); // remove 1 game at index
  res.json({ message: 'Game deleted successfully', game: deletedGame[0] });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port 3000`));
