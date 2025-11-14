const OversBoard = ({ overs }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mt-4">
      <h2 className="text-xl font-bold mb-2">Overs</h2>
      <div className="flex flex-col">
        {overs.map((over, index) => (
          <div key={index} className="flex justify-between items-center py-1">
            <p>Over {over.number}</p>
            <div className="flex gap-2">
              {over.balls.map((ball, i) => (
                <div
                  key={i}
                  className="bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center"
                >
                  {ball}
                </div>
              ))}
            </div>
            <p>{over.runs} runs</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OversBoard;
