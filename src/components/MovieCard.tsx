import { useSpring, animated } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';
import type { Movie } from '../types/movie';
import './MovieCard.css';

interface MovieCardProps {
  movie: Movie;
  onSwipe: (direction: 'left' | 'right') => void;
  style?: React.CSSProperties;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onSwipe, style }) => {
  const [{ x, y, rotate }, api] = useSpring(() => ({
    x: 0,
    y: 0,
    rotate: 0,
  }));

  const bind = useDrag(
    ({ movement: [mx, my], velocity: [vx], direction: [dx], down, cancel }) => {
      const trigger = vx > 0.2 || Math.abs(mx) > 100;

      if (!down && trigger) {
        const dir = dx > 0 ? 'right' : 'left';
        cancel();
        api.start({
          x: (200 + window.innerWidth) * dx,
          y: my,
          rotate: dx * 45,
          config: { friction: 50, tension: 200 },
        });
        setTimeout(() => onSwipe(dir), 200);
      } else {
        api.start({
          x: down ? mx : 0,
          y: down ? my : 0,
          rotate: down ? mx / 10 : 0,
          config: { friction: 50, tension: down ? 800 : 500 },
        });
      }
    }
  );

  const opacity = x.to([-200, 0, 200], [0, 1, 0]);
  const likeOpacity = x.to([0, 100], [0, 1]);
  const nopeOpacity = x.to([0, -100], [0, 1]);

  return (
    <animated.div
      {...bind()}
      className="movie-card"
      style={{
        ...style,
        x,
        y,
        rotate,
        opacity,
        touchAction: 'none',
      }}
    >
      <animated.div
        className="swipe-indicator like"
        style={{ opacity: likeOpacity }}
      >
        ❤️ LIKE
      </animated.div>
      <animated.div
        className="swipe-indicator nope"
        style={{ opacity: nopeOpacity }}
      >
        ✕ NOPE
      </animated.div>

      <div
        className="movie-poster"
        style={{ backgroundImage: `url(${movie.poster})` }}
      />

      <div className="movie-info">
        <div className="movie-header">
          <h2 className="movie-title">{movie.title}</h2>
          <div className="movie-rating">
            ⭐ {movie.rating.toFixed(1)}
          </div>
        </div>

        <div className="movie-meta">
          <span className="movie-year">{movie.year}</span>
          <span className="movie-duration">{movie.duration} min</span>
          <span className="movie-genres">{movie.genres.join(', ')}</span>
        </div>

        <p className="movie-description">{movie.description}</p>

        <div className="movie-director">
          <strong>Reżyseria:</strong> {movie.director}
        </div>
      </div>
    </animated.div>
  );
};
