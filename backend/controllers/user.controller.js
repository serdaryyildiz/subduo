import sequelize from "../database/db.js";
import User from "../models/user.models.js";

export const getUsers = async (req,res,next) => {
    res.send( await User.findAll());
}

const addUser = async (req,res,next) => {
   try{
    const {name , email , password} = req.body;
    const newUser = await User.create({name , email , password});

   }catch(error){
        throw error;
   }
}

