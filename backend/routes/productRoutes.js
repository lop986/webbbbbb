const express = require("express");
const router = express.Router();
// 1. Khang nhớ thêm 'deleteProduct' vào trong ngoặc nhọn này
const { getProducts, addProduct, deleteProduct } = require("../controllers/product");
const auth = require("../middleware/auth"); 

// Lấy danh sách sản phẩm (Ai cũng xem được)
router.get("/", getProducts);

// Thêm sản phẩm (Phải đăng nhập Admin - có Token)
router.post("/", auth, addProduct);

// XÓA sản phẩm (Phải đăng nhập Admin và truyền ID sản phẩm vào link)
// Ví dụ: DELETE http://localhost:5000/api/products/65c1234...
router.delete("/:id", auth, deleteProduct); 

module.exports = router;