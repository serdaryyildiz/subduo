import {Model ,  DataTypes } from "sequelize";
import sequelize from "../database/db";

const User = sequelize.define("User", {
    id : {
        type : DataTypes.INTEGER,
        primaryKey : true,
        autoIncrement : true
    },
    name : {
        type : DataTypes.STRING,
        allowNull : false,

    },
    email:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true,
        validate:{
            function(value){
                return /^\S+@\S+\.\S+$/.test(value);
            }
        }
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false,
        validate:{
            len:[8,20],
            is: {
                args: [
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
                ],
                msg: "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
              }
        }
    },
    createdAt:{
        type:DataTypes.DATE,
        allowNull:false,
        defaultValue:DataTypes.NOW
    },
    updatedAt:{
        type:DataTypes.DATE,
        allowNull:false,
        defaultValue:DataTypes.NOW
    },
    timeStamp:true
});

export default User;
