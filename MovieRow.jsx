import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { searchMovies } from '../services/omdbApi';
import MovieCard from './MovieCard';
import MovieRowSkeleton from './MovieRowSkeleton';

const MovieRow = ({ title, searchTerm, onMovieClick }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scrollX, setScrollX] = useState(0);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const data = await searchMovies(searchTerm, 1);
        if (data.Search) {
          setMovies(data.Search);
        }
      } catch (error) {
        console.error(`Error fetching movies for ${title}:`, error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [searchTerm]);

  const scrollLeft = () => {
    const container = document.getElementById(`row-${title}`);
    if (container) {
      container.scrollBy({ left: -800, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    const container = document.getElementById(`row-${title}`);
    if (container) {
      container.scrollBy({ left: 800, behavior: 'smooth' });
    }
  };

  if (loading) {
    return <MovieRowSkeleton title={title} />;
  }

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 px-4 sm:px-6 lg:px-8">
        {title}
      </h2>
      
      <div className="relative group">
        {/* Left Arrow */}
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-0 bottom-0 z-10 w-12 bg-black/50 hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>

        {/* Movie Row */}
        <div
          id={`row-${title}`}
          className="flex space-x-4 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-8 scroll-smooth"
        >
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} onClick={onMovieClick} />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={scrollRight}
          className="absolute right-0 top-0 bottom-0 z-10 w-12 bg-black/50 hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
