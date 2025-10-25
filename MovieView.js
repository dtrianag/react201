import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Hero from "./Hero.js"; // Hero component

const MovieView = () => {
  const { id } = useParams();
  const [movieDetails, setMovieDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/movies/${id}`);
        const data = await response.json();
        setMovieDetails(data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (isLoading) {
    return <Hero text="Loading..." />; // show Hero while loading
  }

  if (!movieDetails) {
    return <Hero text="Movie not found" />; // show Hero if no movie
  }

  const posterUrl = movieDetails.poster_path
    ? `https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const backdropUrl = movieDetails.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movieDetails.backdrop_path}`
    : null;

  return (
    <>
      {/* Hero with backdrop and movie title */}
      <Hero text={movieDetails.original_title} backdrop={backdropUrl} />

      {/* Movie details layout */}
      <div className="movie-details">

        {/* Left column - poster */}
        <div className="movie-poster-wrap">
          <img src={posterUrl} alt={movieDetails.title} className="movie-poster" />
        </div>

        {/* Right column - details */}
        <div className="movie-info">
          <h2 className="movie-title">{movieDetails.title}</h2>
          <p className="movie-overview">{movieDetails.overview}</p>

          <div className="movie-meta">
            <p>
              <strong>Release Date:</strong> {movieDetails.release_date}
            </p>
            <p>
              <strong>Rating:</strong> {movieDetails.vote_average} / 10
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default MovieView;
