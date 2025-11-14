const Timeline = ({ timeline }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mt-4">
      <h2 className="text-xl font-bold mb-2">Timeline</h2>
      <div className="flex flex-wrap gap-2">
        {timeline.map((event, index) => (
          <div
            key={index}
            className="bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center"
          >
            {event}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
