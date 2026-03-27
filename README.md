# Netflix Clone

A high-performance Netflix Clone built with React, Tailwind CSS, and the OMDB API. This project features a modern, responsive UI with authentication, movie browsing, and detailed movie information.

## 🚀 Features

- **Netflix-style Authentication**: Beautiful Sign-In/Sign-Up pages with blurred background images
- **Hero Banner**: Displays a random high-rated movie with details
- **Movie Rows**: Horizontal scrolling movie rows with categories (Trending Now, Top Picks, Action)
- **Movie Modal**: Detailed movie information popup with Plot, Director, IMDB Rating, and more
- **Responsive Design**: Fully responsive across Mobile, Tablet, and Desktop
- **Loading States**: Shimmer/Skeleton loading animations for better UX
- **Smooth Animations**: Scroll transitions, hover effects, and smooth scrolling

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Lucide React** - Icon library
- **OMDB API** - Movie database API

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation bar with scroll effect
│   ├── HeroBanner.jsx  # Featured movie banner
│   ├── MovieRow.jsx    # Horizontal scrolling movie row
│   ├── MovieCard.jsx   # Individual movie card
│   ├── MovieModal.jsx  # Movie details popup
│   └── *Skeleton.jsx   # Loading state components
├── pages/              # Page components
│   ├── Login.jsx       # Sign-in page
│   ├── SignUp.jsx      # Sign-up page
│   └── Home.jsx        # Main dashboard
├── services/           # API services
│   └── omdbApi.js      # OMDB API integration
├── hooks/              # Custom React hooks
│   └── useAuth.js      # Authentication logic
├── App.jsx             # Main app component with routing
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🔑 API Configuration

The project uses the OMDB API with the provided API key (`e3fc5b78`). The API service is configured in `src/services/omdbApi.js`.

**API Endpoints Used:**
- `getMovieById(imdbID)` - Fetch detailed movie information
- `searchMovies(searchTerm, page)` - Search movies by title
- `getRandomHighRatedMovie()` - Get a random high-rated movie for hero banner

## 🔐 Authentication

The app uses mock authentication stored in `localStorage`. Users can:
- Sign up with email and password (minimum 6 characters)
- Sign in with their credentials
- Sign out from the navbar

**Note:** This is a mock implementation for demonstration purposes. In a production app, you would integrate with a real authentication service.

## 🎨 Key Components

### Navbar
- Sticky navigation that transitions from transparent to black on scroll
- Shows user email and sign-out button
- Responsive design with mobile-friendly layout

### Hero Banner
- Fetches and displays a random high-rated movie
- Shows movie poster, title, description, rating, and runtime
- Includes Play and More Info buttons

### Movie Rows
- Horizontal scrolling rows with arrow navigation
- Categories: "Trending Now", "Top Picks", "Action"
- Smooth scrolling with hover-activated arrows

### Movie Modal
- Opens when clicking a movie card
- Displays comprehensive movie details:
  - Plot
  - Director
  - Cast
  - IMDB Rating
  - Genre
  - Awards
  - Runtime
  - Rating

## 📱 Responsive Design

The app is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎯 Usage

1. **Start the app**: Run `npm run dev`
2. **Sign Up/Login**: Create an account or sign in
3. **Browse Movies**: Scroll through movie rows
4. **View Details**: Click on any movie card to see detailed information
5. **Navigate**: Use the navbar to sign out

## 🚧 Future Enhancements

- Real authentication backend integration
- User favorites/watchlist
- Search functionality
- Video playback (if API provides video URLs)
- User profiles
- More movie categories
- Pagination for movie rows

## 📝 License

This project is for educational purposes.

## 🙏 Acknowledgments

- OMDB API for movie data
- Netflix for design inspiration
- Vite team for the excellent build tool
