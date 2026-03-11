import { Product } from "../../model/product-schema/product-model.js"

const GetProduct = async(req, res) => {
    try {
        const allProducts = await Product.find();
        if(allProducts.length === 0){
            res.status(401).json({message: "Product Not Found"});
        }
        res.status(200).json({message:" Products Found Successfully", products: allProducts});
    } catch (error) {
        res.status(500).json({message: "Internal Server Error"});
    }
}
export default GetProduct;