const express = require('express');
const router = express.Router();
const {
  createMatch,
  getMatches,
  getMatch,
  updateScore,
} = require('../controllers/matchController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createMatch).get(getMatches);
router.route('/:id').get(getMatch);
router.route('/:id/score').put(protect, updateScore);

module.exports = router;
