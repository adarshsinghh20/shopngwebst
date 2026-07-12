const express = require("express");
const router = express.Router();

const {
  createOrder,
  myOrders,
  getOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminmiddleware");

// Create Order (Logged-in User)
// Get All Orders (Admin)
router.route("/").post(protect, createOrder).get(protect, admin, getOrders);

// Get Logged-in User Orders
router.get("/myorders", protect, myOrders);

// Update Order Status (Admin)
router.put("/:id/status", protect, admin, updateOrderStatus);

module.exports = router;
