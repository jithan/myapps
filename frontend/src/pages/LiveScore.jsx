import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMatches, updateMatch } from '../store/slices/matchesSlice';
import ScoreCard from '../components/ScoreCard';
import BatsmanCard from '../components/BatsmanCard';
import BowlerCard from '../components/BowlerCard';
import Timeline from '../components/Timeline';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const LiveScore = () => {
  const dispatch = useDispatch();
  const { matches, loading, error } = useSelector((state) => state.matches);
  const [isConnected, setIsConnected] = useState(socket.connected);

  useEffect(() => {
    dispatch(fetchMatches());

    socket.on('connect', () => {
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('scoreUpdate', (updatedMatch) => {
      dispatch(updateMatch(updatedMatch));
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('scoreUpdate');
    };
  }, [dispatch]);

  if (loading) {
    return <div className="text-center mt-8">Loading...</div>;
  }

  if (error) {
    return <div className="text-center mt-8 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-center">Live Cricket Scores</h1>
        <div>
          {isConnected ? (
            <span className="text-green-500">● Live</span>
          ) : (
            <span className="text-red-500">● Connecting...</span>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {matches.map((match) => (
          <div key={match._id} className="bg-gray-100 p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">{match.teamA.name} vs {match.teamB.name}</h2>
            <ScoreCard
              score={match.innings1.score}
              wickets={match.innings1.wickets}
              overs={match.innings1.overs}
              balls={match.innings1.balls}
              battingTeamName={match.teamA.name}
            />
            <div className="mt-4">
              <div className="flex justify-between text-sm">
                <p>Run Rate: 7.5</p>
                <p>Partnership: 45(30)</p>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="font-bold text-lg mb-2">Batsmen</h3>
              {match.innings1.batsmen.map((batsman) => (
                <BatsmanCard key={batsman.player._id} batsman={batsman} />
              ))}
            </div>
            <div className="mt-4">
              <h3 className="font-bold text-lg mb-2">Bowlers</h3>
              {match.innings1.bowlers.map((bowler) => (
                <BowlerCard key={bowler.player._id} bowler={bowler} />
              ))}
            </div>
            <Timeline timeline={['1', 'W', '4', '0', '2', '6']} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveScore;
