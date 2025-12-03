# News App - Flutter

A modern News application built with Flutter using Clean Architecture and BLoC pattern.

## Features

- ✅ **News List**: Display top headlines from News API
- ✅ **Category Filtering**: Filter news by Business, Entertainment, General, Health
- ✅ **Search**: Search news articles with API or local search (offline)
- ✅ **Article Details**: View full article details with image, title, source, author, and description
- ✅ **Pull to Refresh**: Refresh news list by pulling down
- ✅ **Offline Support**: Local search when no internet connection
- ✅ **Loading States**: Shimmer loading animation
- ✅ **Error Handling**: Graceful error handling with retry option

## Architecture

This app follows **Clean Architecture** principles with clear separation of concerns:

```
lib/
├── core/
│   ├── constants/      # API constants, category constants
│   ├── di/             # Dependency injection setup
│   ├── error/          # Failure classes
│   └── network/        # Network connectivity checker
├── data/
│   ├── datasources/    # Remote data source (API calls)
│   ├── models/         # Data models (JSON parsing)
│   └── repositories/   # Repository implementations
├── domain/
│   ├── entities/       # Business entities
│   ├── repositories/   # Repository interfaces
│   └── usecases/       # Business use cases
└── presentation/
    ├── bloc/           # BLoC state management
    ├── pages/          # Screen widgets
    └── widgets/        # Reusable UI components
```

## Setup Instructions

### 1. Get API Key

1. Go to [https://newsapi.org](https://newsapi.org)
2. Sign up for a free account
3. Get your API key from the dashboard

### 2. Configure API Key

Open `lib/core/constants/api_constants.dart` and replace `YOUR_API_KEY_HERE` with your actual API key:

```dart
static const String apiKey = 'your_actual_api_key_here';
```

### 3. Install Dependencies

```bash
cd flutter_news_app
flutter pub get
```

### 4. Run the App

```bash
flutter run
```

## Dependencies

| Package | Purpose |
|---------|---------|
| `flutter_bloc` | State management (BLoC pattern) |
| `equatable` | Value equality for BLoC states |
| `dio` | HTTP client for API calls |
| `connectivity_plus` | Network connectivity checking |
| `get_it` | Dependency injection |
| `cached_network_image` | Image caching |
| `shimmer` | Loading animations |
| `google_fonts` | Custom typography |
| `dartz` | Functional programming (Either type) |

## Screenshots

The app includes:
- News list with search bar and filter button
- Filter bottom sheet with category selection
- Article detail page with full content
- Pull-to-refresh functionality
- "No Results Found" state

## Design

The app follows a clean, modern design with:
- Navy blue (#1B365D) primary color
- Light gray (#F5F7FA) background
- Card-based article layout
- Rounded corners and subtle shadows
- Smooth animations and transitions

## Branch Strategy

- `part1`: Basic news list implementation
- `part2`: Filters, search, details, and pull-to-refresh

