import { Router } from "express";
import multer from "multer";
import path from "path";
import AddNewProduct from "../add-product.js";
import GetProduct from "../Get-product.js";
import GetProductById from "../GetProductById.js";
import UpdateProduct from "../UpdateProduct.js";

const productRouter = Router();
const storage = multer.diskStorage({
    destination: function(res, file, cb){
        cb(null, "src/uploads/")
    },
    filename: function(res, file, cb){
        const uniqueSuffix = Date.now()+'-'+Math.round(Math.random()*1E9);
        cb(null, file.fieldname+'-'+uniqueSuffix+ path.extname(file.originalname));
    }
});
const upload = multer({storage: storage});

productRouter.post("/add-product", upload.single("PImage"), AddNewProduct);
productRouter.get("/all-Products", GetProduct);
productRouter.get("/get-product/:id", GetProductById);
productRouter.put("/update-product/:id",upload.single("PImage"), UpdateProduct);

export default productRouter;