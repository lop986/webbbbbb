const nodemailer = require("nodemailer");

const sendEmail = async (receiverEmail, code) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            secure: true,
            auth: {
                user: "thachminhkhangdotcom@gmail.com",
                pass: "jbwgmajqaxcswuuj" // Mật khẩu ứng dụng 16 ký tự của Khang
            }
        });

        await transporter.verify(); // Kiểm tra kết nối trước

        await transporter.sendMail({
            from: '"PhucKhang Store" <thachminhkhangdotcom@gmail.com>',
            to: receiverEmail,
            subject: "Mã xác minh tài khoản PhucKhang Store",
            html: `
                <div style="font-family: sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
                    <h2 style="color: #0071e3;">Xác minh tài khoản</h2>
                    <p>Chào bạn, đây là mã OTP để hoàn tất đăng ký tại PhucKhang Store:</p>
                    <h1 style="background: #f5f5f7; padding: 10px; text-align: center; letter-spacing: 5px;">${code}</h1>
                    <p style="font-size: 12px; color: #888;">Mã này có hiệu lực trong 5 phút. Vui lòng không chia sẻ cho ai.</p>
                </div>`
        });
        console.log("✅ [Email]: Đã gửi thành công tới " + receiverEmail);
    } catch (error) {
        console.error("❌ [Lỗi Email]:", error.message);
    }
};

module.exports = sendEmail;