import React, { useState, useEffect, useRef } from 'react';
import { fetchMovies, Movie, IMAGE_BASE_URL } from '../services/tmdb';
import './MovieRow.css';

interface MovieRowProps {
  title: string;
  fetchUrl: string;
}

const MovieRow: React.FC<MovieRowProps> = ({ title, fetchUrl }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [hoveredMovieId, setHoveredMovieId] = useState<number | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const movieData = await fetchMovies(fetchUrl);
        setMovies(movieData);
      } catch (error) {
        console.error(`Error fetching ${title}:`, error);
      }
    };

    fetchData();
  }, [fetchUrl, title]);

  const handleScrollLeft = () => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__container">
        <button className="row__scrollButton row__scrollLeft" onClick={handleScrollLeft}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
        
        <div className="row__posters" ref={rowRef}>
          {movies.map((movie) => (
            <div 
              key={movie.id} 
              className="row__posterContainer"
              onMouseEnter={() => setHoveredMovieId(movie.id)}
              onMouseLeave={() => setHoveredMovieId(null)}
            >
              <img
                className={`row__poster ${hoveredMovieId === movie.id ? 'row__poster--hovered' : ''}`}
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={movie.title || movie.name}
              />
              
              {hoveredMovieId === movie.id && (
                <div className="row__movieInfo">
                  <div className="row__movieActions">
                    <button className="row__actionButton row__playButton">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </button>
                    <button className="row__actionButton row__addButton">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                      </svg>
                    </button>
                    <button className="row__actionButton row__likeButton">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                    </button>
                  </div>
                  <div className="row__movieDetails">
                    <h3 className="row__movieTitle">{movie.title || movie.name}</h3>
                    <div className="row__movieMeta">
                      <span className="row__match">{Math.round(movie.vote_average * 10)}% Match</span>
                      <span className="row__rating">{movie.vote_average.toFixed(1)}</span>
                      <span className="row__year">
                        {movie.release_date ? new Date(movie.release_date).getFullYear() : 
                         movie.first_air_date ? new Date(movie.first_air_date).getFullYear() : 'N/A'}
                      </span>
                    </div>
                    <div className="row__movieGenres">
                      <span className="row__genre">Action</span>
                      <span className="row__genre">Adventure</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <button className="row__scrollButton row__scrollRight" onClick={handleScrollRight}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
