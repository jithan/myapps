# Deployment Guide

## Deploying the Frontend to Vercel

1.  **Sign up for a Vercel account:**
    Go to [vercel.com](https://vercel.com) and sign up for a free account.

2.  **Install the Vercel CLI:**
    ```bash
    npm install -g vercel
    ```

3.  **Deploy the frontend:**
    Navigate to the `frontend` directory and run the following command:
    ```bash
    vercel
    ```
    Follow the prompts to deploy the application. You will be asked to link your project to a new Vercel project.

4.  **Set environment variables:**
    In the Vercel dashboard, go to your project settings and add the following environment variable:
    - `VITE_API_URL`: The URL of your deployed backend (e.g., `https://your-backend-url.onrender.com`)

## Deploying the Backend to Render

1.  **Sign up for a Render account:**
    Go to [render.com](https://render.com) and sign up for a free account.

2.  **Create a new web service:**
    In the Render dashboard, click on "New" and then "Web Service".

3.  **Connect your repository:**
    Connect your Git repository to Render.

4.  **Configure the service:**
    - **Name**: Choose a name for your service (e.g., `cricket-scoreboard-backend`).
    - **Region**: Choose a region close to your users.
    - **Branch**: Choose the branch you want to deploy (e.g., `main`).
    - **Build Command**: `npm install`
    - **Start Command**: `npm start`

5.  **Set environment variables:**
    In the Render dashboard, go to your service settings and add the following environment variables:
    - `MONGO_URI`: Your MongoDB connection string.
    - `JWT_SECRET`: Your JWT secret.

6.  **Deploy:**
    Click on "Create Web Service" to deploy your backend.
