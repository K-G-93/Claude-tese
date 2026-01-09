export interface Movie {
  id: number;
  title: string;
  originalTitle: string;
  year: number;
  rating: number;
  description: string;
  poster: string;
  genres: string[];
  director: string;
  duration: number; // in minutes
}
