import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../App.css";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || "c02ebf53";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div className="details">
      <Link to="/" className="back">⬅ Back</Link>

      <div className="details-content">
        <img src={movie.Poster} alt={movie.Title} />

        <div>
          <h2>{movie.Title}</h2>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
          <p><strong>IMDB:</strong> ⭐ {movie.imdbRating}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
