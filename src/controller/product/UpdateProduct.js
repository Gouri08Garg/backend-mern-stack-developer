import { Product } from "../../model/product-schema/product-model.js";

const UpdateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    // If new image uploaded
    if (req.file) {
      req.body.PImage = req.file.path;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: req.body },   // safer update
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      updatedProduct,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default UpdateProduct;