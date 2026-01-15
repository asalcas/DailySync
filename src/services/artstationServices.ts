import axios from "axios"
import { writeFile } from "../utilities/read_write_files"

/**
 * This function do axios calls to an URL on my .env to obtain the data simulating an normal browser. Then will write the file 
 */
export const getArtstationData = async () => {
    const response = await axios.get(process.env.PROJECTS_URL!, {
        headers: {
            'User-Agent':
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36',
            'Accept': 'application/json',
            'Referer': 'https://www.artstation.com/'
        },
        timeout: 10000
    })
    if (response.status === 200 || response.status === 304) {
        writeFile(response.data)
    }
}