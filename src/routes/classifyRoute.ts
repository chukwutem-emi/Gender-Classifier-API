import express from "express";
import { classifyName } from "../controllers/classifyController";

export const classifyRouter = express.Router();


classifyRouter.get("/classify", classifyName);