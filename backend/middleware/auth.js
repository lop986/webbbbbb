const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
    try {
        const authHeader = req.header("Authorization");
        
        // 1. Kiểm tra xem có Header Authorization không
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ msg: "Không tìm thấy thẻ bài (Token) xác thực!" });
        }

        // 2. Lấy Token sau chữ 'Bearer '
        const token = authHeader.split(" ")[1];
        
        // In ra để Khang soi thử ở Terminal Backend
        console.log("🔑 Token nhận được:", token);

        // 3. Xác thực (Dùng đúng Key Khang đã đặt lúc Login nhé)
        const verified = jwt.verify(token, "SECRET_KEY_CUA_KHANG");
        
        req.user = verified; 
        next(); // Cho phép đi tiếp vào Controller
    } catch (err) {
        console.error("❌ Lỗi Auth Middleware:", err.message);
        res.status(400).json({ msg: "Token không hợp lệ hoặc đã hết hạn!" });
    }
};

module.exports = auth;