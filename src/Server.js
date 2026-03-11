import express from "express";
import cors from "cors";
import connectDB from "./configuration/db-config.js";
import authRoute from "./controller/auth/routes/authRoutes.js";
import productRouter from "./controller/product/routes/productRoute.js";

const app = express();
const port = 9000;
app.use(express.json());
app.use(cors());

app.use("/src/uploads", express.static("src/uploads"));
connectDB();

//API's
app.get("/user", (req, res) => {
  let userData = [
    {
      _id: 123456789,
      name: "Gouri",
      course: "Node.js",
      city: "Haldwani",
    },
    {
      _id: 0,
      name: "Poonam",
      course: "Express.js",
      city: "Nanital",
    },
  ]
  res.send(userData).json();
});
app.use("/auth", authRoute);
app.use("/product", productRouter);


app.listen(port, () => {
  console.log(`Server is running at: http://localhost:${port}`);
})



























//console.log(__dirname);
//console.log(__filename);
//console.log(`Process Id: ${process.pid}`);
//console.log(`node.js version: ${process.version}`);
//console.log(`current working directory: ${process.cwd()}`);

//const server = http.createServer((req, res)=>{
//  if(req.url === "/user"){

//        res.end("Hello I am user. Who are u?")
//  }
//res.end("Welcome to node.js server.")
//});
//server.listen(9000, () => {
//  console.log("server is running at http://localhost:9000");
//});