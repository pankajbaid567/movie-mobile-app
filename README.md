# 🎬 Mobile Movie App

A simple, beautiful React Native movie app built with Expo. Discover popular movies, search for your favorites, and build your personal watchlist!

## ✨ Features

- **🔥 Popular Movies**: Browse trending and popular movies
- **🔍 Search**: Find movies by title or description
- **❤️ Favorites**: Save movies to your personal favorites list
- **📱 Movie Details**: View detailed information including cast, runtime, budget, and more
- **🌙 Dark/Light Mode**: Automatic theme switching
- **📱 Cross-Platform**: Works on iOS, Android, and Web

## 🚀 Tech Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **Expo Router** for navigation
- **React Context** for state management
- **Expo Image** for optimized images
- **Mock Data** (frontend-only implementation)

## 🛠 Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npx expo start
   ```

3. **Run on your device**
   - Scan the QR code with Expo Go app (iOS/Android)
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser

## 📱 App Structure

```
app/
├── (tabs)/              # Tab navigation screens
│   ├── index.tsx        # Popular Movies (Home)
│   ├── search.tsx       # Movie Search
│   └── favorites.tsx    # Favorite Movies
├── movie/[id].tsx       # Movie Details
└── _layout.tsx          # Root layout

components/
├── movie-card.tsx       # Movie card component
├── loading.tsx          # Loading component
└── ...

services/
└── movieService.ts      # Mock movie data service

types/
└── movie.ts            # TypeScript interfaces

contexts/
└── FavoritesContext.tsx # Favorites management
```

## 🎨 Features Overview

### Home Screen
- Grid layout of popular movies
- Pull-to-refresh functionality
- Smooth navigation to movie details

### Search Screen
- Real-time search as you type
- Debounced search for performance
- Empty state handling

### Favorites Screen
- Personal movie collection
- Easy access to saved movies
- Empty state when no favorites

### Movie Details
- Full-screen backdrop image
- Comprehensive movie information
- Add/remove favorites functionality
- Production details and financial data

## 🔧 Customization

The app uses mock data for demonstration. To connect to a real API:

1. Replace `MovieService` methods in `services/movieService.ts`
2. Add API keys and endpoints
3. Update the Movie interfaces if needed

## 🎯 Future Enhancements

- [ ] Real API integration (TMDB, OMDB, etc.)
- [ ] User authentication
- [ ] Movie ratings and reviews
- [ ] Watchlist with different categories
- [ ] Social features (sharing, recommendations)
- [ ] Offline mode with local storage
- [ ] Push notifications for new releases

## 📄 License

This project is open source and available under the MIT License.