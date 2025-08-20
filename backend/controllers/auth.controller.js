//import {sequelize} from "../database/db.js"
import  User from "../models/user.models.js"
import bcrypt from "bcryptjs";

export const signIn = async (req , res , next) => {}

export const signUp = async (req , res , next) => {
    try {
        const {name , email , password} = req.body;

        if(!name){
            return res.status(400).send("Name is required.");
        }

        if(!email){
            return res.status(400).send("Email is required.");
        }

        if(!password){
            return res.status(400).send("Password is required.");
        }

        const passwordPolicy = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if(!passwordPolicy.test(password)){
            return res.status(400).send("Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.");
        }
        const emailExists = await User.findOne({
            where : {email}
        });
        if(emailExists){
            return res.status(400).send("Email already exists.");
        }

        await User.create({
            name , email , 
            password: await bcrypt.hash(password , 12)
        });
        res.status(201).send("User created successfully.");
    }catch(error){
        //next(error); --> Error handling middleware will handle this error
        console.log(error);
        res.status(500).send("Internal server error.");
    }

}

export const signOut = async (req , res , next) => {}