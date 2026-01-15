import { Request, Response } from "express"
import { giveData } from "../services/syncServices"


/**
 * This controller will send the correct response for the API call (200 with content, 200 without content, 400 bad request)
 * @param res 
 */
export const getDataFromJson = async (req: Request, res: Response) => {

    try {
        const data = giveData()
        if (data) {
            res.status(200).json(data)
        } else {
            res.status(200).json(
                {
                    msg: "Data is empty, u can't sync",
                }
            )
        }

    } catch (error) {
        console.log(error)
        res.status(400)
    }

}

