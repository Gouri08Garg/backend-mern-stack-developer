import { Product } from "../../model/product-schema/product-model.js";

const GetAllProduct = async (req, res) => {
    try {
        const allProduct = await Product.find();
        if (allProduct.length === 0) {
            return res.send("no Product found.").json();
        }
        // return res.send({Users: allUsers, totalUsers : allUsers.length}).json();
        return res.status(200).json(
            { products: allProduct, message: "Product found successfully", status: 200 }
        );
    } catch (error) {
        return res.send({
            error: "something wemt wrong! please try again."
        }).json();
    }
};
export default GetAllProduct;