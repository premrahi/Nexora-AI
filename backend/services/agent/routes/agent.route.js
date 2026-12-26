import express from "express";
import { agent } from "../controllers/agent.controller.js";

const chatRouter = express.Router();

chatRouter.post("/chat", agent);

export default chatRouter;
