# 🎬 MovieSwipe

A Tinder-like movie swiping application built with React, TypeScript, and Vite. Discover your next favorite movie by swiping through a curated collection from filmweb.pl!

## Features

- 🎯 **Swipe Interface**: Swipe right to like, left to pass - just like Tinder
- 📱 **Responsive Design**: Works beautifully on mobile and desktop
- 🎨 **Modern UI**: Sleek gradient background and smooth animations
- ⭐ **Movie Ratings**: See ratings, descriptions, and details for each movie
- 📊 **Track Your Choices**: View all your liked movies at the end
- 🔄 **Reset Anytime**: Start over with a fresh deck of movies

## Movie Information

Each movie card displays:
- Movie poster (with beautiful placeholder images)
- Polish and original title
- Release year
- Filmweb.pl rating
- Genre(s)
- Duration
- Director
- Full description in Polish

## How to Use

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser to the local development URL (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Swipe Controls

- **Drag Left**: Pass on the movie
- **Drag Right**: Like the movie
- **❤️ Button**: Like the current movie
- **✕ Button**: Pass on the current movie

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **React Spring** - Smooth animations
- **@use-gesture/react** - Touch and drag gestures
- **CSS3** - Modern styling with gradients and transitions

## Movie Database

The app currently includes 20 popular movies from the filmweb.pl database, including classics like:
- Skazani na Shawshank (The Shawshank Redemption)
- Ojciec chrzestny (The Godfather)
- Mroczny Rycerz (The Dark Knight)
- Pianista (The Pianist)
- And many more...

## Future Enhancements

- Integration with real filmweb.pl API
- Save preferences to local storage
- Filter by genre, year, or rating
- Share liked movies with friends
- Recommendation system based on preferences

## License

MIT

---

Made with ❤️ for movie lovers
