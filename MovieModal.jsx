import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { getMovieById } from '../services/omdbApi';
import MovieModalSkeleton from './MovieModalSkeleton';

const MovieModal = ({ movie, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      if (movie?.imdbID) {
        try {
          setLoading(true);
          const movieDetails = await getMovieById(movie.imdbID);
          setDetails(movieDetails);
        } catch (error) {
          console.error('Error fetching movie details:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchDetails();
  }, [movie]);

  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-netflix-black rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto scrollbar-hide"
        onClick={(e) => e.stopPropagation()}
      >
        {loading ? (
          <MovieModalSkeleton />
        ) : details ? (
          <div className="relative">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/70 hover:bg-black rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Hero Image */}
            {details.Poster && details.Poster !== 'N/A' && (
              <div className="relative h-64 sm:h-80 md:h-96">
                <img
                  src={details.Poster}
                  alt={details.Title}
                  className="w-full h-full object-cover rounded-t-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent" />
              </div>
            )}

            {/* Content */}
            <div className="p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                {details.Title}
              </h2>

              <div className="flex flex-wrap items-center gap-4 mb-6 text-sm sm:text-base">
                {details.imdbRating && details.imdbRating !== 'N/A' && (
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-400">⭐</span>
                    <span className="font-semibold">{details.imdbRating}/10</span>
                    <span className="text-gray-400">IMDB</span>
                  </div>
                )}
                {details.Year && (
                  <span className="text-gray-300">{details.Year}</span>
                )}
                {details.Runtime && details.Runtime !== 'N/A' && (
                  <span className="text-gray-300">{details.Runtime}</span>
                )}
                {details.Rated && details.Rated !== 'N/A' && (
                  <span className="px-2 py-1 bg-gray-700 rounded text-xs">
                    {details.Rated}
                  </span>
                )}
              </div>

              {details.Genre && details.Genre !== 'N/A' && (
                <div className="mb-4">
                  <p className="text-gray-400 text-sm mb-2">Genre</p>
                  <p className="text-white">{details.Genre}</p>
                </div>
              )}

              {details.Director && details.Director !== 'N/A' && (
                <div className="mb-4">
                  <p className="text-gray-400 text-sm mb-2">Director</p>
                  <p className="text-white">{details.Director}</p>
                </div>
              )}

              {details.Actors && details.Actors !== 'N/A' && (
                <div className="mb-4">
                  <p className="text-gray-400 text-sm mb-2">Cast</p>
                  <p className="text-white">{details.Actors}</p>
                </div>
              )}

              {details.Plot && details.Plot !== 'N/A' && (
                <div className="mb-4">
                  <p className="text-gray-400 text-sm mb-2">Plot</p>
                  <p className="text-white leading-relaxed">{details.Plot}</p>
                </div>
              )}

              {details.Awards && details.Awards !== 'N/A' && (
                <div className="mb-4">
                  <p className="text-gray-400 text-sm mb-2">Awards</p>
                  <p className="text-white">{details.Awards}</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="p-8 text-center">
            <p className="text-red-500">Failed to load movie details</p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2 bg-netflix-red rounded hover:bg-red-700 transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
