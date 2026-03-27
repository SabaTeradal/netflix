const HeroSkeleton = () => {
  return (
    <div className="h-[80vh] bg-gray-900 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <div className="h-12 sm:h-16 bg-gray-800 rounded w-3/4 mb-4 animate-pulse" />
          <div className="h-6 bg-gray-800 rounded w-1/2 mb-4 animate-pulse" />
          <div className="space-y-2 mb-6">
            <div className="h-4 bg-gray-800 rounded w-full animate-pulse" />
            <div className="h-4 bg-gray-800 rounded w-5/6 animate-pulse" />
            <div className="h-4 bg-gray-800 rounded w-4/6 animate-pulse" />
          </div>
          <div className="flex gap-4">
            <div className="h-12 bg-gray-800 rounded w-32 animate-pulse" />
            <div className="h-12 bg-gray-800 rounded w-32 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSkeleton;
