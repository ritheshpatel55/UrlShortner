# URL Shortener Application

A full-stack URL shortener application built with Node.js, Express, MongoDB, and React.

## Features

- Shorten long URLs into unique, shareable links
- Automatic HTTP redirects when accessing shortened URLs
- Click tracking for shortened URLs
- Modern, responsive UI
- Copy shortened URL to clipboard

## Project Structure

```
.
├── backend/          # Node.js/Express backend
│   ├── models/       # MongoDB models
│   ├── routes/       # API routes
│   └── server.js     # Express server
├── frontend/         # React frontend
│   ├── public/       # Public assets
│   └── src/          # React components
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/urlshortener
BASE_URL=http://localhost:5000
```

4. Make sure MongoDB is running on your system.

5. Start the backend server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### POST `/api/shorten`
Create a shortened URL.

**Request Body:**
```json
{
  "originalUrl": "https://example.com/very/long/url"
}
```

**Response:**
```json
{
  "originalUrl": "https://example.com/very/long/url",
  "shortUrl": "http://localhost:5000/abc123",
  "shortCode": "abc123"
}
```

### GET `/:shortCode`
Redirect to the original URL.

### GET `/api/stats/:shortCode`
Get statistics for a shortened URL.

**Response:**
```json
{
  "originalUrl": "https://example.com/very/long/url",
  "shortCode": "abc123",
  "clicks": 5,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Usage

1. Start both the backend and frontend servers.
2. Open your browser and navigate to `http://localhost:3000`
3. Enter a long URL in the input field
4. Click "Shorten" to generate a short URL
5. Copy the shortened URL and share it
6. When someone visits the shortened URL, they will be automatically redirected to the original URL

## Technologies Used

- **Backend:**
  - Node.js
  - Express.js
  - MongoDB with Mongoose
  - shortid (for generating unique short codes)
  - CORS

- **Frontend:**
  - React
  - Axios (for API calls)
  - CSS3 (for styling)

## License

ISC

