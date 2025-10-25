import express from 'express';
import dotenv from 'dotenv';
import fetch from 'node-fetch';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(cors());

// ✅ Search route
app.get('/api/search', async (req, res) => {
  const query = req.query.q;
  const apiKey = process.env.TMDB_TOKEN;

  try {
    const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
      query
    )}&include_adult=false&language=en-US&page=1&api_key=${apiKey}`;

    console.log("Fetching search results:", url);

    const response = await fetch(url, {
      headers: { accept: 'application/json' },
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching search results:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// ✅ Movie details route
app.get('/api/movies/:id', async (req, res) => {
  const movieId = req.params.id;
  const apiKey = process.env.TMDB_TOKEN;

  try {
    const url = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}&language=en-US`;

    console.log("Fetching movie details:", url);

    const response = await fetch(url, {
      headers: { accept: 'application/json' },
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching movie details:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// 🚀 Start server
app.listen(5000, () => console.log('✅ Server running on port 5000'));
