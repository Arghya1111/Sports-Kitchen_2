const express = require('express');
const Order = require('../models/Order');
const Meal = require('../models/Meal');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Middleware to authenticate user
const authenticateUser = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Create new order
router.post('/', authenticateUser, async (req, res) => {
  try {
    const {
      items,
      deliveryAddress,
      paymentMethod,
      specialInstructions
    } = req.body;

    // Validate items and calculate total
    let totalAmount = 0;
    let nutritionSummary = {
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
      totalCalories: 0
    };

    const orderItems = [];

    for (const item of items) {
      const meal = await Meal.findById(item.mealId);
      if (!meal || !meal.availability) {
        return res.status(400).json({
          error: `Meal ${meal?.name || 'unknown'} is not available`
        });
      }

      const itemTotal = meal.price * item.quantity;
      totalAmount += itemTotal;

      // Calculate nutrition
      nutritionSummary.totalProtein += meal.macros.protein * item.quantity;
      nutritionSummary.totalCarbs += meal.macros.carbs * item.quantity;
      nutritionSummary.totalFat += meal.macros.fat * item.quantity;
      nutritionSummary.totalCalories += meal.macros.calories * item.quantity;

      orderItems.push({
        meal: meal._id,
        quantity: item.quantity,
        price: meal.price,
        customizations: item.customizations || []
      });
    }

    // Create order
    const order = new Order({
      user: req.userId,
      items: orderItems,
      totalAmount,
      deliveryAddress,
      paymentMethod,
      specialInstructions,
      nutritionSummary,
      timeline: [{
        status: 'pending',
        timestamp: new Date(),
        note: 'Order placed successfully'
      }],
      estimatedDeliveryTime: new Date(Date.now() + 30 * 60 * 1000) // 30 minutes
    });

    await order.save();

    // Populate meal details for response
    await order.populate('items.meal', 'name image price macros');

    res.status(201).json({
      message: 'Order placed successfully',
      order
    });

  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Server error creating order' });
  }
});

// Get user orders
router.get('/my-orders', authenticateUser, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;

    const filter = { user: req.userId };
    if (status) filter.status = status;

    const orders = await Order.find(filter)
      .populate('items.meal', 'name image price macros')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(filter);

    res.json({
      orders,
      pagination: {
        current: Number(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Server error fetching orders' });
  }
});

// Get single order
router.get('/:orderId', authenticateUser, async (req, res) => {
  try {
    const order = await Order.findOne({
      orderId: req.params.orderId,
      user: req.userId
    }).populate('items.meal', 'name image price macros');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order });

  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Server error fetching order' });
  }
});

// Update order status (for admin/delivery partners)
router.patch('/:orderId/status', async (req, res) => {
  try {
    const { status, note, location } = req.body;

    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Update status
    order.status = status;
    order.timeline.push({
      status,
      timestamp: new Date(),
      note
    });

    // Update delivery partner location if provided
    if (location && order.deliveryPartner) {
      order.deliveryPartner.currentLocation = {
        lat: location.lat,
        lng: location.lng,
        timestamp: new Date()
      };
    }

    // Set actual delivery time if delivered
    if (status === 'delivered') {
      order.actualDeliveryTime = new Date();
    }

    await order.save();

    // Emit real-time update via Socket.IO
    const io = req.app.get('io');
    if (io) {
      io.to(`order-${order.orderId}`).emit('order-status-update', {
        orderId: order.orderId,
        status: order.status,
        timeline: order.timeline,
        deliveryPartner: order.deliveryPartner
      });
    }

    res.json({
      message: 'Order status updated successfully',
      order
    });

  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ error: 'Server error updating order status' });
  }
});

// Cancel order
router.patch('/:orderId/cancel', authenticateUser, async (req, res) => {
  try {
    const { reason } = req.body;

    const order = await Order.findOne({
      orderId: req.params.orderId,
      user: req.userId
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check if order can be cancelled
    if (['delivered', 'cancelled'].includes(order.status)) {
      return res.status(400).json({
        error: 'Order cannot be cancelled at this stage'
      });
    }

    order.status = 'cancelled';
    order.timeline.push({
      status: 'cancelled',
      timestamp: new Date(),
      note: reason || 'Cancelled by customer'
    });

    await order.save();

    res.json({
      message: 'Order cancelled successfully',
      order
    });

  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({ error: 'Server error cancelling order' });
  }
});

module.exports = router;