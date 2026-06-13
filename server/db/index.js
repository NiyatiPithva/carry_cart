import mongoose from "mongoose"
import { DB_NAME } from "../constants.js"

const connectDB = async()  => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        // console.log("connection established...",connectionInstance);
        
    } catch (error) {
        console.log("err -->>",error)
    }
}

export default connectDB;