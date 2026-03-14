# Photo Gallery Web App

This project is a React Photo Gallery application built as part of the Celebrare Frontend Internship Pre-Screening Assignment.

## Features

- Fetches 30 photos from the Picsum Photos API
- Displays photos in a responsive grid layout
- Real-time search filter by author name
- Favourite photos using a heart icon
- Favourite photos persist using localStorage
- Loading spinner while fetching data
- Error message if API request fails

## Technologies Used

- React
- Vite
- Tailwind CSS
- FontAwesome Icons

## React Concepts Used

- Custom Hook (useFetchPhotos)
- useReducer for managing favourites
- useCallback for search handler optimization
- useMemo for filtering photos efficiently

## API Used

https://picsum.photos/v2/list?limit=30

## Responsive Layout

- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 4 columns

## How to Run

Install dependencies:

npm install

Run development server:

npm run dev

Open in browser:

http://localhost:5173
