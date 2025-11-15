# Headless Drupal Theme with React

This project demonstrates a headless Drupal setup where the frontend is a React application.

## Project Structure

- `drupal_theme/`: Contains the Drupal theme (`react_headless`).
- `react_app/`: Contains the React application.

## Installation

### 1. Drupal Setup

1.  **Place the theme:** Copy the `react_headless` directory from `drupal_theme` into your Drupal installation's `/themes/custom` directory.
2.  **Enable the theme:** Go to the "Appearance" page in your Drupal admin dashboard (`/admin/appearance`) and install and set "React Headless" as the default theme.
3.  **Permissions:** Ensure that the "access content" permission is enabled for anonymous and authenticated users, depending on your needs. This is required to access the `/react-app` page.
4.  **JSON:API:** Make sure the JSON:API module is enabled in your Drupal installation. It is included in Drupal core.
5.  **CORS:** For local development, you may need to configure Cross-Origin Resource Sharing (CORS). You can do this by adding the following to your `development.services.yml` or `services.yml` file:

    ```yml
    parameters:
      cors.config:
        enabled: true
        allowedHeaders: ['x-csrf-token','authorization','content-type','accept','origin','x-requested-with', 'x-app-id']
        allowedMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
        allowedOrigins: ['*']
        exposedHeaders: false
        maxAge: false
        supportsCredentials: false
    ```

### 2. React App Setup (for development)

1.  **Navigate to the React app directory:**
    ```bash
    cd react_app
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The React app will be running on `http://localhost:5173`.

## How it Works

1.  The Drupal theme `react_headless` provides a route `/react-app`.
2.  This route is handled by the `ReactAppController`, which loads a simple Twig template.
3.  The Twig template (`page--react-app.html.twig`) contains a single `<div id="root"></div>`.
4.  The `react_headless.libraries.yml` file attaches the compiled React application's JavaScript and CSS to this page.
5.  The React application then takes over the rendering of the content, fetching data from Drupal's JSON:API.

## Building the React App for Production

1.  **Navigate to the React app directory:**
    ```bash
    cd react_app
    ```
2.  **Run the build command:**
    ```bash
    npm run build
    ```
3.  **Copy the build files:** After the build is complete, copy the contents of the `react_app/dist` directory into the `drupal_theme/react_headless/react_build` directory.
4.  **Update `libraries.yml`:** If the filenames of the generated CSS and JS files have changed, update the `react_headless.libraries.yml` file accordingly.
5.  **Clear Drupal cache:** Clear the Drupal cache to ensure the new assets are loaded.
