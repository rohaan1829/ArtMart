const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.post('/', verifyToken, requireRole('buyer'), orderController.createOrder);
router.get('/artist', verifyToken, requireRole('artist'), orderController.getArtistOrders); // Must come before /:id routes
router.get('/', verifyToken, orderController.getMyOrders); // Returns buyer orders or artist orders based on role
router.patch('/:id/status', verifyToken, orderController.updateOrderStatus);

module.exports = router;
