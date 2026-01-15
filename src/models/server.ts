import express, { Application } from "express"
import cron from "node-cron"
import cors from "cors"
import { getArtstationData } from "../services/artstationServices"
import syncRouter from "../routes/syncRouter";

class Servidor { // Is an server Object to instanciate a complete "SelfWorking Server"
    private app: Application;
    private port: String

    constructor() {
        this.app = express();
        this.port = process.env.PORT || "3000";
        this.listen();
        this.middlewares();
        this.serverRouter();
        this.syncJson();
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log(`Server is working and listening PORT: ${this.port}`)
        })
    }

    middlewares() {
        this.app.use(express.json()),
            this.app.use(cors({
                origin: "http://localhost:5173",
                credentials: true
            }))
    }

    serverRouter() {
        this.app.use(syncRouter)
    }

    syncJson() {
        cron.schedule("0 2 * * *", async () => {
            try {
                await getArtstationData()
                console.log(`Datos guardados con éxito en el projects.json`)
            } catch (error) {
                console.log(`Error al sincronizar: ${error}`)
            }
        })
    }
}


export default Servidor