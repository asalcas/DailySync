import fs from "fs"
import path from "path"
import { readFile } from "../utilities/read_write_files"

/**
 * This service will obtain the string data and will parse that to JSON
 * @returns JSON OBJECT dataReturns
 */
export const giveData = () => {
    const data = readFile()
    let dataReturn = ""

    if (!data || data === "") {
        dataReturn = ""
    } else {
        dataReturn = JSON.parse(data)
    }
    return dataReturn
}