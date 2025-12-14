const Artwork = require('../models/artworkModel');

const artworkController = {
  createArtwork: async (req, res) => {
    try {
      const { title, description, price } = req.body;
      const file = req.file;

      if (!title || !price || !file) {
        return res.status(400).json({ message: 'Title, price, and image are required' });
      }

      const imageUrl = `/uploads/${file.filename}`;
      const newArtwork = await Artwork.create(title, description, price, imageUrl, req.user.id);
      
      res.status(201).json(newArtwork);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  },

  getAllArtworks: async (req, res) => {
    try {
      const artworks = await Artwork.findAll();
      res.json(artworks);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  },

  getArtworkById: async (req, res) => {
    try {
      const artwork = await Artwork.findById(req.params.id);
      if (!artwork) {
        return res.status(404).json({ message: 'Artwork not found' });
      }
      res.json(artwork);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  },

  updateArtwork: async (req, res) => {
    try {
      const artwork = await Artwork.findById(req.params.id);
      if (!artwork) return res.status(404).json({ message: 'Artwork not found' });

      // Check ownership
      if (artwork.artist_id !== req.user.id) {
        return res.status(403).json({ message: 'Not authorized' });
      }

      const { title, description, price } = req.body;
      const updatedArtwork = await Artwork.update(req.params.id, title, description, price);
      
      res.json(updatedArtwork);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  },

  deleteArtwork: async (req, res) => {
    try {
      const artwork = await Artwork.findById(req.params.id);
      if (!artwork) return res.status(404).json({ message: 'Artwork not found' });

      if (artwork.artist_id !== req.user.id) {
        return res.status(403).json({ message: 'Not authorized' });
      }

      await Artwork.delete(req.params.id);
      res.json({ message: 'Artwork removed' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  }
};

module.exports = artworkController;
