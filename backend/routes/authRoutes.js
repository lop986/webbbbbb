const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const auth = require("../middleware/auth"); // Gọi thêm "bảo vệ" auth vào đây

// Các route không cần đăng nhập
router.post("/register", authController.register);
router.post("/verify", authController.verify);
router.post("/login", authController.login);

// Route cần đăng nhập (phải có auth) và dùng phương thức PUT
router.put("/change-password", auth, authController.changePassword);

module.exports = router;