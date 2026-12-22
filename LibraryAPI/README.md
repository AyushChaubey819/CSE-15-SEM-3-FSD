# Library Management API

REST API built with Node.js, Express.js, MongoDB and Mongoose.

## Run
1. Install Node.js 20.19 or newer, and MongoDB (or create a MongoDB Atlas cluster).
2. `npm install`
3. Copy `.env.example` to `.env`; change `MONGO_URI` if you use Atlas.
4. `npm start` (server: http://localhost:5000)

## Endpoints
| Method | Endpoint | Task |
|---|---|---|
| POST | /api/books | Add a book |
| GET | /api/books | Get all books |
| GET | /api/books/:id | Get one book |
| PUT | /api/books/:id | Update a book |
| DELETE | /api/books/:id | Delete a book |
| POST | /api/issues | Issue a book |
| GET | /api/issues | Get issue records with book details |
| PUT | /api/issues/:id/return | Return a book |

## Testing
Import `LibraryAPI.postman_collection.json` into Postman and run the requests from top to bottom.
The book and issue IDs are saved automatically.
