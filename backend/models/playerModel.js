const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, enum: ['Batsman', 'Bowler', 'All-rounder'], required: true },
  team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
});

const Player = mongoose.model('Player', playerSchema);

module.exports = Player;
