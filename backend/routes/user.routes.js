import { Router } from "express";
import  {getUsers}  from "../controllers/user.controller.js"

const userRoutes = Router();

userRoutes.get("/" , getUsers);

userRoutes.post("/new-user" , (req , res) => res.send({ title : "CREATE new user"}));

userRoutes.put("/:id" , (req , res) => res.send({ title : "UPDATE user"}));

userRoutes.delete("/:id" , (req , res) => res.send({ title : "DELETE user"}));

userRoutes.get("/:id" , (req , res) => res.send({ title : "GET specific user"}));


export default userRoutes;