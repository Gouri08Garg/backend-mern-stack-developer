import { Router } from "express";
import SingUp from "../sign-up-api.js";
import GetAllUsers from "../get-all-users-api.js";

const authRoute = Router();

authRoute.post("/sign-Up",SingUp);
authRoute.get("/all-Users", GetAllUsers);

export default authRoute;