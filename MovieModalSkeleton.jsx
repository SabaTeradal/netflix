const MovieModalSkeleton = () => {
  return (
    <div className="relative">
      <div className="h-64 sm:h-80 md:h-96 bg-gray-800 animate-pulse rounded-t-lg" />
      <div className="p-6 sm:p-8">
        <div className="h-8 bg-gray-800 rounded w-3/4 mb-4 animate-pulse" />
        <div className="h-6 bg-gray-800 rounded w-1/2 mb-6 animate-pulse" />
        <div className="space-y-4">
          <div className="h-4 bg-gray-800 rounded w-full animate-pulse" />
          <div className="h-4 bg-gray-800 rounded w-5/6 animate-pulse" />
          <div className="h-4 bg-gray-800 rounded w-4/6 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default MovieModalSkeleton;
