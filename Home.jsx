import { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import MovieModal from '../components/MovieModal';

const Home = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />
      
      <main className="pt-16">
        <HeroBanner />
        
        <div className="py-8">
          <MovieRow title="Trending Now" searchTerm="Marvel" onMovieClick={handleMovieClick} />
          <MovieRow title="Top Picks" searchTerm="Batman" onMovieClick={handleMovieClick} />
          <MovieRow title="Action" searchTerm="Action" onMovieClick={handleMovieClick} />
        </div>
      </main>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Home;
