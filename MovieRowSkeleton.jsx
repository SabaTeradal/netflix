import MovieSkeleton from './MovieSkeleton';

const MovieRowSkeleton = ({ title }) => {
  return (
    <div className="mb-8">
      <div className="h-8 bg-gray-800 rounded w-48 mb-4 mx-4 sm:mx-6 lg:mx-8 animate-pulse" />
      <div className="flex space-x-4 px-4 sm:px-6 lg:px-8">
        {[...Array(6)].map((_, i) => (
          <MovieSkeleton key={i} />
        ))}
      </div>
    </div>
  );
};

export default MovieRowSkeleton;
