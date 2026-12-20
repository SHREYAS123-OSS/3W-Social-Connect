# 3W Social Connect

A mini social media application built as a full-stack web development
project. Users can create accounts, publish text and image posts, view a
public feed, like posts, and comment on posts.

## Live Demo

-   **Frontend:** https://threew-social-connect.vercel.app/
-   **Backend API:** https://threew-social-connect.onrender.com/

## Tech Stack

### Frontend

-   React
-   Vite
-   CSS
-   Axios
-   React Router DOM
-   Lucide React

### Backend

-   Node.js
-   Express.js
-   MongoDB Atlas
-   Mongoose
-   JSON Web Token (JWT)
-   bcryptjs
-   Multer
-   Cloudinary

## Features

-   User signup and login with email and password
-   Email and password validation
-   Password hashing using bcryptjs
-   JWT-based authentication
-   Create text posts
-   Upload image posts using Cloudinary
-   Public social feed
-   Like and unlike posts
-   Add comments to posts
-   Light, dark, and system theme options
-   Responsive layout for different screen sizes

## Project Structure

``` text
3W-Social-App/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── postRoutes.js
│   ├── server.js
│   └── package.json
└── .gitignore
```

## Run Locally

### 1. Clone the repository

``` bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd 3W-Social-App
```

### 2. Set up the backend

``` bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

``` env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the backend:

``` bash
npm run dev
```

The backend runs locally at `http://localhost:5000`.

### 3. Set up the frontend

Open another terminal:

``` bash
cd frontend
npm install
npm run dev
```

Vite will show the local frontend URL in the terminal, usually
`http://localhost:5173`.

For local development, set the API base URL in `frontend/src/App.jsx`
to:

``` js
const API = "http://localhost:5000/api";
```

For the deployed frontend, the API base URL is:

``` js
const API = "https://threew-social-connect.onrender.com/api";
```

## API Routes

### Authentication

  Method   Endpoint             Description
  -------- -------------------- -------------------------
  POST     `/api/auth/signup`   Register a new user
  POST     `/api/auth/login`    Log in an existing user

### Posts

  --------------------------------------------------------------------------
  Method                  Endpoint                   Description
  ----------------------- -------------------------- -----------------------
  GET                     `/api/posts`               Get public posts

  POST                    `/api/posts`               Create a post
                                                     (authentication
                                                     required)

  POST                    `/api/posts/upload`        Upload an image
                                                     (authentication
                                                     required)

  PUT                     `/api/posts/:id/like`      Like or unlike a post
                                                     (authentication
                                                     required)

  POST                    `/api/posts/:id/comment`   Add a comment
                                                     (authentication
                                                     required)
  --------------------------------------------------------------------------

## Database

The application uses MongoDB Atlas with two collections:

-   `users` --- stores registered user details and hashed passwords.
-   `posts` --- stores post content, image URLs, likes, comments, and
    post ownership.

Image files are uploaded to Cloudinary. The resulting image URL is saved
with the post in MongoDB.

## Deployment

-   **Frontend:** Vercel
-   **Backend:** Render
-   **Database:** MongoDB Atlas
-   **Image storage:** Cloudinary

## Security Notes

-   Keep `.env` files out of GitHub.
-   Never publish MongoDB, JWT, or Cloudinary credentials.
-   Passwords are stored as hashes, not plain text.

## Author

Developed as a full-stack social media application project.
