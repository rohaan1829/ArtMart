const Order = require('../models/orderModel');
const Artwork = require('../models/artworkModel');

const orderController = {
  createOrder: async (req, res) => {
    try {
      const { artworkId } = req.body;
      
      const artwork = await Artwork.findById(artworkId);
      if (!artwork) return res.status(404).json({ message: 'Artwork not found' });

      // Optional: Check if already sold? Spec doesn't strictly say artworks are unique/one-off but usually art is.
      // Ignoring for scaffold simplicity per "beginner-friendly".

      const newOrder = await Order.create(req.user.id, artworkId);
      
      // Return order with artist payment details for buyer reference
      const orderWithPayment = {
        ...newOrder,
        artist_payment_details: artwork.artist_payment_details,
        artist_name: artwork.artist_name,
        artwork_title: artwork.title,
        artwork_price: artwork.price
      };
      
      res.status(201).json(orderWithPayment);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  },

  getMyOrders: async (req, res) => {
    try {
      // Return orders based on user role
      if (req.user.role === 'artist') {
        const orders = await Order.findByArtistId(req.user.id);
        return res.json(orders);
      } else {
        const orders = await Order.findByBuyerId(req.user.id);
        return res.json(orders);
      }
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  },

  getArtistOrders: async (req, res) => {
    try {
      const orders = await Order.findByArtistId(req.user.id);
      res.json(orders);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  },

  updateOrderStatus: async (req, res) => {
    try {
      const { status } = req.body;
      const order = await Order.findById(req.params.id);
      if (!order) return res.status(404).json({ message: 'Order not found' });
      
      // Verify the user is the artist of the artwork
      const artwork = await Artwork.findById(order.artwork_id);
      if (!artwork) return res.status(404).json({ message: 'Artwork not found' });
      
      if (artwork.artist_id !== req.user.id) {
        return res.status(403).json({ message: 'Not authorized to update this order' });
      }
      
      // Validate status transitions
      const validStatuses = ['pending', 'paid', 'delivered', 'completed', 'cancelled'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }
      
      const updatedOrder = await Order.updateStatus(req.params.id, status);
      res.json(updatedOrder);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server Error' });
    }
  }
};

module.exports = orderController;
