
import fs from "fs"
import path from "path"

const dataDir = path.join(__dirname, "../data")
const filePath = path.join(dataDir, "projects.json")

/**
 * This function will write the content of the file selected "data" in the route "filepath"
 * @param data 
 */
export const writeFile = async (data: string) => {

    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true })
    }
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8")
}

/**
 * This function will return the content in String format of the file selected in the route "filepath"
 * @returns the content of file selected
 */
export const readFile = () => {
    return fs.readFileSync(filePath, "utf-8")
}