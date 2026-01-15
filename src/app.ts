import Servidor from "./models/server"
import dotenv from "dotenv"


dotenv.config() // Using data from .env file
const serverInstance = new Servidor() // An instance of my Server model

