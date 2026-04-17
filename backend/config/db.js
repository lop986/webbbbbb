const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        // Link kết nối chuẩn cho MongoDB chạy Local trên máy tính
        // Dùng 127.0.0.1 sẽ an toàn và ít lỗi hơn dùng chữ "localhost" ở các bản Node.js mới
        const conn = await mongoose.connect("mongodb://127.0.0.1:27017/PhucKhang_db");
        
        console.log(`✅ Kết nối MongoDB Phúc Khang thành công!`);
    } catch (error) {
        console.error(`❌ Lỗi kết nối: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;