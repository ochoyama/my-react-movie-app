import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || "c02ebf53";

function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const searchMovies = async () => {
    if (!query) return;

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`
      );
      const data = await res.json();

      if (data.Search) setMovies(data.Search);
      else setMovies([]);
    } catch (err) {
      console.error("Search failed:", err);
      setMovies([]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") searchMovies();
  };

  return (
    <div className="app">
      <h1>🎬 Movie Search</h1>

      <div className="search">
        <input
          placeholder="Search movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={searchMovies}>Search</button>
      </div>

      <div className="movies">
        {movies.map((movie) => (
          <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID}>
            <div className="movie">
              <img src={movie.Poster} alt={movie.Title} />
              <h3>{movie.Title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
