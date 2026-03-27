import { useState, useEffect } from 'react';
import { getRandomHighRatedMovie } from '../services/omdbApi';
import { Play, Info } from 'lucide-react';
import HeroSkeleton from './HeroSkeleton';

const HeroBanner = () => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRandomMovie = async () => {
      try {
        setLoading(true);
        const randomMovie = await getRandomHighRatedMovie();
        setMovie(randomMovie);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRandomMovie();
  }, []);

  if (loading) {
    return <HeroSkeleton />;
  }

  if (error || !movie) {
    return (
      <div className="h-[80vh] flex items-center justify-center">
        <p className="text-red-500">Failed to load featured movie</p>
      </div>
    );
  }

  const truncateDescription = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  };

  return (
    <header
      className="relative h-[80vh] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url(${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/1920x1080'})`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              {movie.Title}
            </h1>
            
            <div className="flex items-center space-x-4 mb-4 text-sm sm:text-base">
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <span className="text-green-500 font-semibold">
                  ⭐ {movie.imdbRating}/10
                </span>
              )}
              {movie.Year && (
                <span className="text-gray-300">{movie.Year}</span>
              )}
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <span className="text-gray-300">{movie.Runtime}</span>
              )}
            </div>

            <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 leading-relaxed">
              {truncateDescription(movie.Plot || movie.Title, 200)}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-white text-black rounded hover:bg-gray-300 transition-colors font-semibold">
                <Play className="w-5 h-5 fill-current" />
                <span>Play</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-600/70 text-white rounded hover:bg-gray-600 transition-colors font-semibold">
                <Info className="w-5 h-5" />
                <span>More Info</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeroBanner;
