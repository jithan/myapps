# Database Schema

## Teams Collection

- **name**: `String` - The name of the team.
- **players**: `[ObjectId]` - An array of player ObjectIds, referencing the `Players` collection.

## Players Collection

- **name**: `String` - The name of the player.
- **role**: `String` - The player's role (e.g., 'Batsman', 'Bowler', 'All-rounder').
- **team**: `ObjectId` - The ObjectId of the team the player belongs to, referencing the `Teams` collection.

## Matches Collection

- **teamA**: `ObjectId` - The ObjectId of the first team, referencing the `Teams` collection.
- **teamB**: `ObjectId` - The ObjectId of the second team, referencing the `Teams` collection.
- **overs**: `Number` - The total number of overs in the match.
- **status**: `String` - The status of the match (e.g., 'Upcoming', 'Live', 'Finished').
- **toss**: `Object` - Information about the toss.
  - **winner**: `ObjectId` - The ObjectId of the team that won the toss.
  - **decision**: `String` - The decision of the toss-winning team ('Bat' or 'Bowl').
- **innings1**: `Object` - Information about the first innings.
  - **battingTeam**: `ObjectId` - The ObjectId of the batting team.
  - **bowlingTeam**: `ObjectId` - The ObjectId of the bowling team.
  - **score**: `Number` - The total score of the innings.
  - **wickets**: `Number` - The total number of wickets fallen in the innings.
  - **overs**: `Number` - The total number of overs bowled in the innings.
  - **balls**: `Number` - The number of balls bowled in the current over.
  - **batsmen**: `[Object]` - An array of batsmen in the innings.
    - **player**: `ObjectId` - The ObjectId of the batsman.
    - **runs**: `Number` - The number of runs scored by the batsman.
    - **balls**: `Number` - The number of balls faced by the batsman.
    - **fours**: `Number` - The number of fours hit by the batsman.
    - **sixes**: `Number` - The number of sixes hit by the batsman.
    - **strikeRate**: `Number` - The strike rate of the batsman.
    - **status**: `String` - The status of the batsman ('Not Out' or 'Out').
  - **bowlers**: `[Object]` - An array of bowlers in the innings.
    - **player**: `ObjectId` - The ObjectId of the bowler.
    - **overs**: `Number` - The number of overs bowled by the bowler.
    - **maidens**: `Number` - The number of maiden overs bowled by the bowler.
    - **runs**: `Number` - The number of runs conceded by the bowler.
    - **wickets**: `Number` - The number of wickets taken by the bowler.
    - **economy**: `Number` - The economy rate of the bowler.
  - **fallOfWickets**: `[Object]` - An array of fall of wickets in the innings.
    - **player**: `ObjectId` - The ObjectId of the batsman who got out.
    - **score**: `Number` - The score at which the wicket fell.
    - **overs**: `Number` - The over at which the wicket fell.
- **innings2**: `Object` - Information about the second innings (same structure as `innings1`).
- **winner**: `ObjectId` - The ObjectId of the winning team.
- **createdAt**: `Date` - The timestamp when the match was created.

## Users Collection

- **name**: `String` - The name of the user.
- **email**: `String` - The email of the user.
- **password**: `String` - The hashed password of the user.
- **isAdmin**: `Boolean` - A flag to indicate if the user is an admin.
