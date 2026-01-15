import { Router } from "express";
import { getDataFromJson } from "../controllers/syncController";

const syncRouter = Router()

syncRouter.get("/api/sync", getDataFromJson)

export default syncRouter