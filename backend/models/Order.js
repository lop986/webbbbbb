const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    email: { type: String }, 
    username: { type: String, default: "Khách hàng" },
    orderCode: { 
        type: String, 
        default: () => "PK" + Math.floor(100000 + Math.random() * 900000) 
    },
    products: [
        {
            name: { type: String, required: true },
            price: { type: Number, required: true },
        }
    ],
    totalAmount: { type: Number, required: true },
    status: { 
        type: String, 
        enum: ["Chờ xử lý", "Đã xác nhận", "Đã hủy"], 
        default: "Chờ xử lý" 
    }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);