import express from "express";
import { PORT } from "./config/env.js";
import userRouter from "./routes/user.routes.js";
import  sequelize  from "./database/db.js";
import authRoutes from "./routes/auth.routes.js";

var app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api/v1/users" , userRouter);
app.use("api/v1/auth" , authRoutes)

app.use('/', (req,res) => {
    res.send("Helöv");
});

app.listen(PORT || 5000 , async () => {
    console.log(`App is running at http://localhost:${PORT}`);
    await sequelize.authenticate();
    console.log("Postgres connected");
    await sequelize.sync({force:true});
    console.log("Database & tables created!"); 
});

export default app;
