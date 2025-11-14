# API Documentation

## Teams API

- **POST /api/teams**
  - **Description**: Create a new team.
  - **Access**: Private (Admin)
  - **Request Body**:
    ```json
    {
      "name": "Team Name",
      "players": [
        {
          "name": "Player Name",
          "role": "Batsman"
        }
      ]
    }
    ```
  - **Response**:
    ```json
    {
      "_id": "team_id",
      "name": "Team Name",
      "players": [
        {
          "_id": "player_id",
          "name": "Player Name",
          "role": "Batsman",
          "team": "team_id"
        }
      ]
    }
    ```

- **GET /api/teams**
  - **Description**: Get all teams.
  - **Access**: Public
  - **Response**: An array of team objects.

- **GET /api/teams/:id**
  - **Description**: Get a single team by ID.
  - **Access**: Public
  - **Response**: A team object.

- **POST /api/teams/:id/players**
  - **Description**: Add a player to a team.
  - **Access**: Private (Admin)
  - **Request Body**:
    ```json
    {
      "name": "Player Name",
      "role": "Bowler"
    }
    ```
  - **Response**: The created player object.

## Matches API

- **POST /api/matches**
  - **Description**: Create a new match.
  - **Access**: Private (Admin)
  - **Request Body**:
    ```json
    {
      "teamA": "team_a_id",
      "teamB": "team_b_id",
      "overs": 20
    }
    ```
  - **Response**: The created match object.

- **GET /api/matches**
  - **Description**: Get all matches.
  - **Access**: Public
  - **Response**: An array of match objects.

- **GET /api/matches/:id**
  - **Description**: Get a single match by ID.
  - **Access**: Public
  - **Response**: A match object.

- **PUT /api/matches/:id/score**
  - **Description**: Update the score of a match.
  - **Access**: Private (Admin)
  - **Request Body**:
    ```json
    {
      "innings": "innings1",
      "score": 150,
      "wickets": 3,
      "overs": 15,
      "balls": 0,
      "batsmen": [...],
      "bowlers": [...],
      "fallOfWickets": [...]
    }
    ```
  - **Response**: The updated match object.

## Users API

- **POST /api/users**
  - **Description**: Register a new user.
  - **Access**: Public
  - **Request Body**:
    ```json
    {
      "name": "User Name",
      "email": "user@example.com",
      "password": "password"
    }
    ```
  - **Response**:
    ```json
    {
      "_id": "user_id",
      "name": "User Name",
      "email": "user@example.com",
      "isAdmin": false,
      "token": "jwt_token"
    }
    ```

- **POST /api/users/login**
  - **Description**: Authenticate a user and get a token.
  - **Access**: Public
  - **Request Body**:
    ```json
    {
      "email": "user@example.com",
      "password": "password"
    }
    ```
  - **Response**:
    ```json
    {
      "_id": "user_id",
      "name": "User Name",
      "email": "user@example.com",
      "isAdmin": false,
      "token": "jwt_token"
    }
    ```
