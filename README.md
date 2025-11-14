# Cricket Scoreboard App

This is a full-stack cricket scoreboard application built with the MERN stack (MongoDB, Express, React, Node.js) and Socket.IO for real-time score updates.

## Prerequisites

- Node.js (v14 or higher)
- npm
- MongoDB

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd cricket-scoreboard-app
    ```

2.  **Install backend dependencies:**
    ```bash
    cd backend
    npm install
    ```

3.  **Install frontend dependencies:**
    ```bash
    cd ../frontend
    npm install
    ```

## Environment Variables

In the `backend` directory, create a `.env` file and add the following environment variables:

```
MONGO_URI=mongodb://localhost:27017/cricket-scoreboard
JWT_SECRET=your_jwt_secret
```

Replace `your_jwt_secret` with a secret of your choice.

## Running the Application

1.  **Start the backend server:**
    ```bash
    cd backend
    npm start
    ```
    The server will start on port 5000.

2.  **Start the frontend development server:**
    ```bash
    cd frontend
    npm run dev
    ```
    The frontend will be available at `http://localhost:3000`.

## Admin Panel

The admin panel is located at `http://localhost:3000/admin`. To access it, you will need to register a new user and then log in. The first registered user will be an admin.
