const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const auth = require("../middleware/auth");

router.post("/", auth, orderController.createOrder);
router.get("/my-orders", auth, orderController.getMyOrders);
router.get("/admin/all", auth, orderController.getAllOrders);
router.put("/admin/update/:id", auth, orderController.updateOrderStatus);

module.exports = router;