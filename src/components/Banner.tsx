import React, { useState, useEffect } from 'react';
import { fetchMovies, Movie, BACKDROP_BASE_URL } from '../services/tmdb';
import './Banner.css';

const Banner: React.FC = () => {
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    const fetchRandomMovie = async () => {
      try {
        const movies = await fetchMovies('/trending/all/week');
        const randomMovie = movies[Math.floor(Math.random() * movies.length)];
        setMovie(randomMovie);
      } catch (error) {
        console.error('Error fetching banner movie:', error);
      }
    };

    fetchRandomMovie();
  }, []);

  const truncate = (str: string, n: number) => {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  };

  if (!movie) {
    return <div className="banner__placeholder"></div>;
  }

  return (
    <header
      className="banner"
      style={{
        backgroundImage: `url("${BACKDROP_BASE_URL}${movie.backdrop_path}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie.title || movie.name}
        </h1>
        <div className="banner__buttons">
          <button className="banner__button">Play</button>
          <button className="banner__button">My List</button>
        </div>
        <h1 className="banner__description">
          {truncate(movie.overview, 150)}
        </h1>
      </div>
      <div className="banner--fadeBottom" />
    </header>
  );
};

export default Banner;
