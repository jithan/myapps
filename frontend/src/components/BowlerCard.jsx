const BowlerCard = ({ bowler }) => {
  return (
    <div className="flex justify-between items-center py-1">
      <p>{bowler.name}</p>
      <div className="flex gap-4">
        <p>
          {bowler.overs}-{bowler.maidens}-{bowler.runs}-{bowler.wickets}
        </p>
      </div>
    </div>
  );
};

export default BowlerCard;
