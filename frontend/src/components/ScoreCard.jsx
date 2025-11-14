const ScoreCard = ({ score, wickets, overs, balls, battingTeamName }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-2">{battingTeamName}</h2>
      <div className="flex justify-between items-center">
        <p className="text-3xl font-bold">
          {score}/{wickets}
        </p>
        <p className="text-lg">
          ({overs}.{balls})
        </p>
      </div>
    </div>
  );
};

export default ScoreCard;
