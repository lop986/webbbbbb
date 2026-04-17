const Order = require("../models/Order");

// 1. Tạo đơn hàng mới
exports.createOrder = async (req, res) => {
    try {
        const { products, totalAmount } = req.body;
        
        const newOrder = new Order({
            userId: req.user.id,
            email: req.user.email || "no-email@khang.com", 
            username: req.user.username || "Khách hàng",
            products: products,
            totalAmount: totalAmount,
            status: "Chờ xử lý" 
        });

        await newOrder.save();
        res.status(201).json({ success: true, message: "Đã lưu đơn hàng thành công!" });
    } catch (err) {
        console.error("Lỗi Backend:", err);
        res.status(500).json({ success: false, message: "Lỗi Server: " + err.message });
    }
};

// 2. Xem lịch sử đơn hàng của User
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (err) {
        res.status(500).json({ message: "Lỗi khi tải lịch sử đơn hàng!" });
    }
};

// 3. Admin xem tất cả đơn
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (err) {
        res.status(500).json({ message: "Lỗi tải danh sách Admin!" });
    }
};

// 4. Admin duyệt đơn
exports.updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; 

        const updatedOrder = await Order.findByIdAndUpdate(
            id, 
            { status: status }, 
            { new: true }
        );
        res.status(200).json({ success: true, message: "Cập nhật thành công!", order: updatedOrder });
    } catch (err) {
        res.status(500).json({ message: "Lỗi cập nhật trạng thái!" });
    }
};