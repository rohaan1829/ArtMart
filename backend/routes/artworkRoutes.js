const express = require('express');
const router = express.Router();
const artworkController = require('../controllers/artworkController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', artworkController.getAllArtworks);
router.get('/:id', artworkController.getArtworkById);

// Protected Routes
router.post('/', verifyToken, requireRole('artist'), upload.single('image'), artworkController.createArtwork);
router.put('/:id', verifyToken, requireRole('artist'), artworkController.updateArtwork);
router.delete('/:id', verifyToken, requireRole('artist'), artworkController.deleteArtwork);

module.exports = router;
