const Review = require('../models/reviewModel');

const reviewController = {
  addReview: async (req, res) => {
    try {
      const { artworkId, rating, comment } = req.body;
      
      if (!artworkId || !rating) {
        return res.status(400).json({ message: 'Artwork ID and rating are required' });
      }

      const newReview = await Review.create(artworkId, req.user.id, rating, comment);
      res.status(201).json(newReview);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  },

  getArtworkReviews: async (req, res) => {
    try {
      const reviews = await Review.findByArtworkId(req.params.artworkId);
      res.json(reviews);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  }
};

module.exports = reviewController;
