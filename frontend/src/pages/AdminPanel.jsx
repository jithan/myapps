import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMatches } from '../store/slices/matchesSlice';
import axios from 'axios';

const AdminPanel = () => {
  const dispatch = useDispatch();
  const { matches } = useSelector((state) => state.matches);
  const { userInfo } = useSelector((state) => state.auth);
  const [selectedMatch, setSelectedMatch] = useState('');
  const [innings, setInnings] = useState('innings1');
  const [score, setScore] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [overs, setOvers] = useState(0);
  const [balls, setBalls] = useState(0);

  useEffect(() => {
    dispatch(fetchMatches());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(
      `http://localhost:5000/api/matches/${selectedMatch}/score`,
      {
        innings,
        score,
        wickets,
        overs,
        balls,
      },
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="match" className="block font-bold mb-2">
            Select Match
          </label>
          <select
            id="match"
            value={selectedMatch}
            onChange={(e) => setSelectedMatch(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="">Select a match</option>
            {matches.map((match) => (
              <option key={match._id} value={match._id}>
                {match.teamA.name} vs {match.teamB.name}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="innings" className="block font-bold mb-2">
            Innings
          </label>
          <select
            id="innings"
            value={innings}
            onChange={(e) => setInnings(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="innings1">Innings 1</option>
            <option value="innings2">Innings 2</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="mb-4">
            <label htmlFor="score" className="block font-bold mb-2">
              Score
            </label>
            <input
              type="number"
              id="score"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="wickets" className="block font-bold mb-2">
              Wickets
            </label>
            <input
              type="number"
              id="wickets"
              value={wickets}
              onChange={(e) => setWickets(e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="overs" className="block font-bold mb-2">
              Overs
            </label>
            <input
              type="number"
              id="overs"
              value={overs}
              onChange={(e) => setOvers(e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="balls" className="block font-bold mb-2">
              Balls
            </label>
            <input
              type="number"
              id="balls"
              value={balls}
              onChange={(e) => setBalls(e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Update Score
        </button>
      </form>
    </div>
  );
};

export default AdminPanel;
