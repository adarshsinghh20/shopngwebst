const Order = require("../models/order");
const sendEmail = require("../utils/sendEmail");

// Create Order
const createOrder = async (req, res) => {
  try {
    const { products, totalAmount, address, paymentId } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({
        message: "Invalid order data",
      });
    }

    const newOrder = new Order({
      user: req.user._id,
      products,
      totalAmount,
      address,
      paymentId,
    });

    await newOrder.save();

    const message = `Dear ${req.user.name},

Thank you for your order!

Order ID: ${newOrder._id}
Total Amount: ₹${totalAmount}

We will notify you once your order is shipped.

Thank you for shopping with us!

Best Regards,
ShopNest Team`;

    await sendEmail(req.user.email, "Order Confirmation", message);

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order: newOrder,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Logged-in User Orders
const myOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    }).populate("products.product", "name price image");

    res.json(orders);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// Admin - Get All Orders
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("products.product", "name price image");

    res.json(orders);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// Admin - Update Order Status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    order.status = status;

    await order.save();

    res.json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  myOrders,
  getOrders,
  updateOrderStatus,
};
