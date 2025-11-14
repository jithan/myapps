const express = require('express');
const router = express.Router();
const {
  createTeam,
  addPlayer,
  getTeams,
  getTeam,
} = require('../controllers/teamController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createTeam).get(getTeams);
router.route('/:id').get(getTeam);
router.route('/:id/players').post(protect, addPlayer);

module.exports = router;
