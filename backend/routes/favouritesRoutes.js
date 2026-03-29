const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const favouritesController = require('../controllers/favouritesController');

// Get all properties
router.get('/properties', authMiddleware, favouritesController.getProperties);

// Get user's favourites
router.get('/my-favourites', authMiddleware, favouritesController.getFavourites);

// Add to favourites
router.post('/add', authMiddleware, favouritesController.addFavourite);

// Remove from favourites
router.post('/remove', authMiddleware, favouritesController.removeFavourite);

module.exports = router;
