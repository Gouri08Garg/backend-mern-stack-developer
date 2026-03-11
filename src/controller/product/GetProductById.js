import { Product } from "../../model/product-schema/product-model.js"

const GetProductById = async (req, res) => {
    try {
        const { id } = req.params
        const product = await Product.findById(id);
        console.log(product);
        if(!product){
            res.status(401).json({message: "Product not found"});
        }

        res.status(200).json({
            success: true,
            product,
        });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
}
export default GetProductById;
