const Match = require('../models/matchModel');
const { getIO } = require('../socket');

// @desc    Create a new match
// @route   POST /api/matches
// @access  Private
const createMatch = async (req, res) => {
  const { teamA, teamB, overs } = req.body;

  try {
    const match = new Match({
      teamA,
      teamB,
      overs,
    });

    const createdMatch = await match.save();
    res.status(201).json(createdMatch);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all matches
// @route   GET /api/matches
// @access  Public
const getMatches = async (req, res) => {
  try {
    const matches = await Match.find({})
      .populate('teamA', 'name')
      .populate('teamB', 'name');
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single match
// @route   GET /api/matches/:id
// @access  Public
const getMatch = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id)
      .populate('teamA')
      .populate('teamB')
      .populate('innings1.batsmen.player')
      .populate('innings1.bowlers.player')
      .populate('innings2.batsmen.player')
      .populate('innings2.bowlers.player');
    if (match) {
      res.json(match);
    } else {
      res.status(404).json({ message: 'Match not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update match score
// @route   PUT /api/matches/:id/score
// @access  Private
const updateScore = async (req, res) => {
  const { innings, score, wickets, overs, balls, batsmen, bowlers, fallOfWickets } = req.body;
  const matchId = req.params.id;

  try {
    const match = await Match.findById(matchId);

    if (match) {
      const inningsToUpdate = match[innings];
      inningsToUpdate.score = score;
      inningsToUpdate.wickets = wickets;
      inningsToUpdate.overs = overs;
      inningsToUpdate.balls = balls;
      inningsToUpdate.batsmen = batsmen;
      inningsToUpdate.bowlers = bowlers;
      inningsToUpdate.fallOfWickets = fallOfWickets;

      const updatedMatch = await match.save();

      // Emit the score update to all connected clients
      getIO().emit('scoreUpdate', updatedMatch);

      res.json(updatedMatch);
    } else {
      res.status(404).json({ message: 'Match not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createMatch,
  getMatches,
  getMatch,
  updateScore,
};
