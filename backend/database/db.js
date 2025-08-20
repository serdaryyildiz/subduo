import { Sequelize } from "sequelize";


const sequelize = new Sequelize(process.env.DB_URI, {
    dialect: "postgres",
    dialectOptions : {
        ssl: true,
    },
});

export default sequelize;