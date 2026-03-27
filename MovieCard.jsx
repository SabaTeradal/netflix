import { useState } from 'react';
import MovieSkeleton from './MovieSkeleton';

const MovieCard = ({ movie, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick(movie);
    }
  };

  return (
    <div
      className="flex-shrink-0 w-40 sm:w-48 md:w-56 cursor-pointer transform transition-transform hover:scale-105"
      onClick={handleClick}
    >
      <div className="relative aspect-[2/3] rounded overflow-hidden bg-gray-800">
        {!imageLoaded && !imageError && <MovieSkeleton />}
        
        {movie.Poster && movie.Poster !== 'N/A' && !imageError ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-800 text-gray-500">
            <span className="text-xs text-center px-2">{movie.Title}</span>
          </div>
        )}
      </div>
      
      {imageLoaded && (
        <div className="mt-2">
          <p className="text-sm text-gray-300 truncate">{movie.Title}</p>
          {movie.Year && (
            <p className="text-xs text-gray-500">{movie.Year}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default MovieCard;
