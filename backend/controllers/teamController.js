const Team = require('../models/teamModel');
const Player = require('../models/playerModel');

// @desc    Create a new team
// @route   POST /api/teams
// @access  Private
const createTeam = async (req, res) => {
  const { name, players } = req.body;

  try {
    const team = new Team({
      name,
    });

    const createdTeam = await team.save();

    if (players && players.length > 0) {
      for (const playerData of players) {
        const player = new Player({
          ...playerData,
          team: createdTeam._id,
        });
        await player.save();
        createdTeam.players.push(player._id);
      }
      await createdTeam.save();
    }

    res.status(201).json(createdTeam);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Add a player to a team
// @route   POST /api/teams/:id/players
// @access  Private
const addPlayer = async (req, res) => {
  const { name, role } = req.body;
  const teamId = req.params.id;

  try {
    const team = await Team.findById(teamId);

    if (team) {
      const player = new Player({
        name,
        role,
        team: teamId,
      });

      const createdPlayer = await player.save();
      team.players.push(createdPlayer._id);
      await team.save();

      res.status(201).json(createdPlayer);
    } else {
      res.status(404).json({ message: 'Team not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all teams
// @route   GET /api/teams
// @access  Public
const getTeams = async (req, res) => {
  try {
    const teams = await Team.find({}).populate('players');
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single team
// @route   GET /api/teams/:id
// @access  Public
const getTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id).populate('players');
    if (team) {
      res.json(team);
    } else {
      res.status(404).json({ message: 'Team not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTeam,
  addPlayer,
  getTeams,
  getTeam,
};
