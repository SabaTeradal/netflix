const API_KEY = 'e3fc5b78';
const BASE_URL = 'https://www.omdbapi.com/';

/**
 * Fetch movie by IMDB ID
 * @param {string} imdbID - The IMDB ID of the movie
 * @returns {Promise<Object>} Movie details
 */
export const getMovieById = async (imdbID) => {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${imdbID}`);
    if (!response.ok) {
      throw new Error('Failed to fetch movie details');
    }
    const data = await response.json();
    if (data.Response === 'False') {
      throw new Error(data.Error || 'Movie not found');
    }
    return data;
  } catch (error) {
    console.error('Error fetching movie by ID:', error);
    throw error;
  }
};

/**
 * Search movies by title
 * @param {string} searchTerm - The search term
 * @param {number} page - Page number (default: 1)
 * @returns {Promise<Object>} Search results with movies array
 */
export const searchMovies = async (searchTerm, page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&page=${page}`
    );
    if (!response.ok) {
      throw new Error('Failed to search movies');
    }
    const data = await response.json();
    if (data.Response === 'False') {
      return { Search: [], totalResults: 0 };
    }
    return data;
  } catch (error) {
    console.error('Error searching movies:', error);
    return { Search: [], totalResults: 0 };
  }
};

/**
 * Get random high-rated movie
 * @returns {Promise<Object>} Random movie details
 */
export const getRandomHighRatedMovie = async () => {
  try {
    // Search for popular movies
    const popularTerms = ['Marvel', 'Batman', 'Inception', 'Interstellar', 'The Dark Knight'];
    const randomTerm = popularTerms[Math.floor(Math.random() * popularTerms.length)];
    
    const searchData = await searchMovies(randomTerm, 1);
    
    if (searchData.Search && searchData.Search.length > 0) {
      // Get a random movie from the results
      const randomIndex = Math.floor(Math.random() * searchData.Search.length);
      const randomMovie = searchData.Search[randomIndex];
      
      // Fetch full details
      const fullDetails = await getMovieById(randomMovie.imdbID);
      return fullDetails;
    }
    
    throw new Error('No movies found');
  } catch (error) {
    console.error('Error fetching random movie:', error);
    throw error;
  }
};
