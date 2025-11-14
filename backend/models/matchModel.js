const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  teamA: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
  teamB: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
  overs: { type: Number, required: true },
  status: { type: String, enum: ['Upcoming', 'Live', 'Finished'], default: 'Upcoming' },
  toss: {
    winner: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    decision: { type: String, enum: ['Bat', 'Bowl'] },
  },
  innings1: {
    battingTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    bowlingTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    score: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    overs: { type: Number, default: 0 },
    balls: { type: Number, default: 0 },
    batsmen: [
      {
        player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
        runs: { type: Number, default: 0 },
        balls: { type: Number, default: 0 },
        fours: { type: Number, default: 0 },
        sixes: { type: Number, default: 0 },
        strikeRate: { type: Number, default: 0 },
        status: { type: String, enum: ['Not Out', 'Out'], default: 'Not Out' },
      },
    ],
    bowlers: [
      {
        player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
        overs: { type: Number, default: 0 },
        maidens: { type: Number, default: 0 },
        runs: { type: Number, default: 0 },
        wickets: { type: Number, default: 0 },
        economy: { type: Number, default: 0 },
      },
    ],
    fallOfWickets: [
      {
        player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
        score: { type: Number },
        overs: { type: Number },
      },
    ],
  },
  innings2: {
    battingTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    bowlingTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    score: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    overs: { type: Number, default: 0 },
    balls: { type: Number, default: 0 },
    batsmen: [
      {
        player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
        runs: { type: Number, default: 0 },
        balls: { type: Number, default: 0 },
        fours: { type: Number, default: 0 },
        sixes: { type: Number, default: 0 },
        strikeRate: { type: Number, default: 0 },
        status: { type: String, enum: ['Not Out', 'Out'], default: 'Not Out' },
      },
    ],
    bowlers: [
      {
        player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
        overs: { type: Number, default: 0 },
        maidens: { type: Number, default: 0 },
        runs: { type: Number, default: 0 },
        wickets: { type: Number, default: 0 },
        economy: { type: Number, default: 0 },
      },
    ],
    fallOfWickets: [
      {
        player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
        score: { type: Number },
        overs: { type: Number },
      },
    ],
  },
  winner: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
  createdAt: { type: Date, default: Date.now },
});

const Match = mongoose.model('Match', matchSchema);

module.exports = Match;
