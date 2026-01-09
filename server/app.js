import express, { json } from "express"
import { config } from "dotenv";
import errorMiddleware from "./middleware/Error.js";
import db_connect from "./data/db_connect.js";
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.auth.routes.js"
import taskRouter from "./routes/task.routes.js"

config({
    path: "./data/config.env"
});

db_connect();


const app = express();
const PORT = process.env.PORT || 5000;


// Middleware
app.use(json())
app.use(cookieParser())

app.use("/api/v1/user", userRouter);
app.use("/api/v1/task", taskRouter);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: `Server running on port : ${PORT}`,
        project: `Todo App Assignment`,
        port: PORT,
        db_Name: "MongoDb"
    })
});



app.listen(PORT, () => {
    console.log(`Server running on port : ${PORT}`);
})

app.use(errorMiddleware);