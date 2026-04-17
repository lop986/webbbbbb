const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

// 1. Khai báo các đường dẫn Routes
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes"); // <--- MỚI: Thêm route đơn hàng

// Cấu hình biến môi trường
dotenv.config();

const app = express();

// 2. Kết nối Cơ sở dữ liệu MongoDB
connectDB();

// 3. Middleware cấu hình hệ thống
app.use(cors()); // Cho phép Frontend gọi API
app.use(express.json()); // Cho phép Server đọc dữ liệu JSON gửi lên

// 4. Định nghĩa các điểm cuối (Endpoints) của API
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes); // <--- MỚI: Kích hoạt API Đơn hàng

// 5. Trang chủ Server (Dùng để kiểm tra Server có sống hay không)
app.get("/", (req, res) => {
    res.send("🚀 API Phúc Khang Store đang hoạt động mượt mà!");
});

// 6. Xử lý lỗi 404 (Khi khách gọi sai đường dẫn)
app.use((req, res, next) => {
    res.status(404).json({ message: "Đường dẫn API này không tồn tại!" });
});

// 7. Xử lý lỗi hệ thống tập trung
app.use((err, req, res, next) => {
    console.error("Lỗi Server:", err.stack);
    res.status(500).json({ message: "Có lỗi xảy ra từ phía máy chủ!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`-------------------------------------------`);
    console.log(`🚀 Server PhucKhang đang chạy tại cổng ${PORT}`);
    console.log(`📱 Frontend: http://127.0.0.1:5500 (hoặc cổng Live Server)`);
    console.log(`-------------------------------------------`);
});