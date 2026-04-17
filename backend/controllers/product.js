const Product = require("../models/product");

// 1. Lấy tất cả sản phẩm
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find(); 
        res.json(products || []); 
    } catch (err) {
        console.error("Lỗi getProducts:", err);
        res.status(500).json([]);
    }
};

// 2. Thêm sản phẩm
exports.addProduct = async (req, res) => {
    try {
        const productData = { ...req.body };
        if (req.user) {
            productData.owner = req.user.id;
        }
        const newProduct = new Product(productData);
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        console.error("Lỗi addProduct:", err);
        res.status(500).json({ message: "Lỗi lưu sản phẩm!" });
    }
};

// 3. XÓA SẢN PHẨM (Đây là chìa khóa để nút Xóa hoạt động)
exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params; 
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });
        }

        res.json({ message: "Xóa sản phẩm thành công!" });
    } catch (err) {
        console.error("Lỗi deleteProduct:", err);
        res.status(500).json({ message: "Lỗi hệ thống khi xóa!" });
    }
};