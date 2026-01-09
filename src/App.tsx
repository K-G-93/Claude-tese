import { useState } from 'react';
import { MovieCard } from './components/MovieCard';
import { movies } from './data/movies';
import type { Movie } from './types/movie';
import './App.css';

function App() {
  const [currentMovies, setCurrentMovies] = useState<Movie[]>([...movies].reverse());
  const [likedMovies, setLikedMovies] = useState<Movie[]>([]);
  const [passedMovies, setPassedMovies] = useState<Movie[]>([]);

  const handleSwipe = (direction: 'left' | 'right') => {
    const movie = currentMovies[currentMovies.length - 1];

    if (direction === 'right') {
      setLikedMovies([...likedMovies, movie]);
    } else {
      setPassedMovies([...passedMovies, movie]);
    }

    setTimeout(() => {
      setCurrentMovies((prev) => prev.slice(0, -1));
    }, 300);
  };

  const handleButtonSwipe = (direction: 'left' | 'right') => {
    if (currentMovies.length > 0) {
      handleSwipe(direction);
      // Trigger programmatic swipe animation
      const currentCard = document.querySelector('.movie-card') as HTMLElement;
      if (currentCard) {
        const moveDistance = direction === 'right' ? 500 : -500;
        currentCard.style.transition = 'transform 0.3s ease-out';
        currentCard.style.transform = `translateX(${moveDistance}px) rotate(${direction === 'right' ? 30 : -30}deg)`;
      }
    }
  };

  const resetMovies = () => {
    setCurrentMovies([...movies].reverse());
    setLikedMovies([]);
    setPassedMovies([]);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🎬 MovieSwipe</h1>
        <p className="app-subtitle">Znajdź swój następny film</p>
      </header>

      <div className="card-container">
        {currentMovies.length === 0 ? (
          <div className="no-more-cards">
            <h2>To wszystkie filmy! 🎉</h2>
            <p>Polubiłeś: {likedMovies.length} filmów</p>
            <p>Pominąłeś: {passedMovies.length} filmów</p>
            <button className="reset-button" onClick={resetMovies}>
              🔄 Zacznij od nowa
            </button>

            {likedMovies.length > 0 && (
              <div className="liked-list">
                <h3>Twoje ulubione filmy:</h3>
                <ul>
                  {likedMovies.map((movie) => (
                    <li key={movie.id}>
                      {movie.title} ({movie.year}) - ⭐ {movie.rating}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          currentMovies
            .slice(-3)
            .reverse()
            .map((movie, index) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onSwipe={handleSwipe}
                style={{
                  zIndex: currentMovies.length - index,
                  scale: 1 - index * 0.05,
                  opacity: 1 - index * 0.3,
                }}
              />
            ))
        )}
      </div>

      {currentMovies.length > 0 && (
        <div className="action-buttons">
          <button
            className="action-button nope-button"
            onClick={() => handleButtonSwipe('left')}
          >
            ✕
          </button>
          <button
            className="action-button like-button"
            onClick={() => handleButtonSwipe('right')}
          >
            ❤️
          </button>
        </div>
      )}

      <footer className="app-footer">
        <p>Filmy z bazy filmweb.pl • {currentMovies.length} pozostało</p>
      </footer>
    </div>
  );
}

export default App;
