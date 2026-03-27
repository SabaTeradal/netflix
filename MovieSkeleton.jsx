const MovieSkeleton = () => {
  return (
    <div className="flex-shrink-0 w-40 sm:w-48 md:w-56">
      <div className="aspect-[2/3] bg-gray-800 rounded animate-pulse" />
      <div className="mt-2 space-y-2">
        <div className="h-4 bg-gray-800 rounded w-3/4 animate-pulse" />
        <div className="h-3 bg-gray-800 rounded w-1/2 animate-pulse" />
      </div>
    </div>
  );
};

export default MovieSkeleton;
