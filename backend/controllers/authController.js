const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken"); 
const sendEmail = require("../utils/sendEmail");

// --- ĐĂNG KÝ ---
const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        let user = await User.findOne({ email });
        if (user && user.isVerified) return res.status(400).json({ message: "Email đã tồn tại!" });

        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
        const hashedPassword = await bcrypt.hash(password, 10);

        if (user) {
            user.username = username; user.password = hashedPassword; user.otp = otpCode;
            user.otpExpires = Date.now() + 5 * 60 * 1000;
        } else {
            user = new User({ username, email, password: hashedPassword, otp: otpCode, otpExpires: Date.now() + 5 * 60 * 1000 });
        }
        await user.save();
        await sendEmail(email, otpCode);
        res.status(200).json({ message: "Đã gửi mã OTP!" });
    } catch (err) { res.status(500).json({ message: "Lỗi đăng ký!" }); }
};

// --- XÁC MINH OTP ---
const verify = async (req, res) => {
    try {
        const { email, code } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "Người dùng không tồn tại!" });

        if (user.otp != code) return res.status(400).json({ message: "Mã OTP sai!" });
        if (user.otpExpires < Date.now()) return res.status(400).json({ message: "Mã OTP hết hạn!" });

        user.isVerified = true;
        user.otp = undefined; user.otpExpires = undefined;
        await user.save();
        res.status(200).json({ message: "Xác minh thành công!" });
    } catch (err) { res.status(500).json({ message: "Lỗi xác minh!" }); }
};

// --- ĐĂNG NHẬP (Bản chuẩn có Token) ---
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        
        if (!user) return res.status(404).json({ message: "Tài khoản không tồn tại!" });
        if (!user.isVerified) return res.status(401).json({ message: "Chưa xác minh OTP!" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Sai mật khẩu!" });

        // Tạo Token - Chìa khóa để Backend mở cửa cho Admin
        const token = jwt.sign(
            { id: user._id, email: user.email }, 
            "SECRET_KEY_CUA_KHANG", 
            { expiresIn: "1d" }
        );

        res.json({ 
            message: "Thành công!", 
            token: token, 
            userId: user._id,
            username: user.username, 
            email: user.email 
        });
    } catch (err) { 
        res.status(500).json({ message: "Lỗi đăng nhập!" }); 
    }
};

// --- ĐỔI MẬT KHẨU (Đã tối ưu bảo mật) ---
const changePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;
        
        // Lấy ID từ Token xác thực thay vì lấy email từ phía client gửi lên
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "Tài khoản không tồn tại!" });

        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) return res.status(400).json({ message: "Mật khẩu cũ không đúng!" });

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();
        res.json({ message: "Đã đổi mật khẩu!" });
    } catch (err) { res.status(500).json({ message: "Lỗi hệ thống!" }); }
};

// --- CHÌA KHÓA ĐỂ SỬA LỖI APP CRASHED ---
module.exports = {
    register,
    verify,
    login,
    changePassword
};