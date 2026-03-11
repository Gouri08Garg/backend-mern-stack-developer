import {Product} from "../../model/product-schema/product-model.js";

const AddNewProduct =async (req, res) => {
    try {
        const data = {
            PName: req.body.PName,
           PCategory: req.body.PCategory,
            PPrice: req.body.PPrice,
            PDescription: req.body.PDescription,
        }
        if(req.file.fieldname === "PImage"){
            data.PImage =  req.file.path;
        }
        const newProduct = new Product(data);
        await newProduct.save();
        return res.status(201).json({message: "Your API is working", data: newProduct});
    } catch (error) {
        console.log(error);
    }
}

export default AddNewProduct;