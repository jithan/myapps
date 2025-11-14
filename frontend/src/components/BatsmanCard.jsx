const BatsmanCard = ({ batsman }) => {
  return (
    <div className="flex justify-between items-center py-1">
      <p>{batsman.name}</p>
      <div className="flex gap-4">
        <p>{batsman.runs}</p>
        <p>({batsman.balls})</p>
      </div>
    </div>
  );
};

export default BatsmanCard;
