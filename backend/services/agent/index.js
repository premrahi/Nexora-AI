import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import chatRouter from "./routes/agent.route.js";
dotenv.config();


const port = process.env.PORT;

const app = express();

app.use(express.json());

app.get("/", chatRouter);

app.get("/", (req, res) => {
  res.json({ message: "hello from agent" });
});

app.listen(port, () => {
  connectDB();
  console.log(`chat service is running at PORT : ${port}`);
});
