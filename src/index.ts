import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import routes from "./routes";
import { errorHandler } from "./middlewares/errorHandler";
import { connectDB } from "./config/db";

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// app.use("/todos", todoRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running in the ${PORT}`);
} )

app.use("/api", routes);

app.get("/", (req, res) => {
    res.send("Server is running")
})

app.use(errorHandler);


