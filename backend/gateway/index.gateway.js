import "dotenv/config";
import express from "express";
import proxy from "express-http-proxy";
import cors from "cors";
import cookieParser from "cookie-parser";
import getCurrentUser from "./controller/user.controller.js";
import protect from "./middleware/auth.middleware.js";
import { proxyWithHeader } from "./utils/proxyWithHeader.js";
import morgan from "morgan";

const port = process.env.PORT;

const app = express();
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(morgan("dev"));
app.use(cookieParser());

app.use("/api/auth", proxy(process.env.AUTH_URI));
app.use("/api/chat", protect, proxyWithHeader(process.env.CHAT_URI));
app.use("/api/agent", protect, proxy(process.env.AGENT_URI));

app.get("/", (req, res) => {
  res.json({ message: "hello from gateway" });
});

app.get("/api/me", protect, getCurrentUser);

app.listen(port, () => {
  console.log(`gateway started at  ${port}`);
});
