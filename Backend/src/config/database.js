// we want to connect to the database
// since we are going to export this connection we must write it as a function
import mongoose from "mongoose"

const connectDB= async ()=>{
    try {
        const connection= await mongoose.connect(
            process.env.MONGODB_URI
        )
        console.log(`the db has been connected  ${connection.connection.host}`);
        
        
    } catch (error) {
        console.log("the db connection has failed", error)
        process.exit(1)
    }
}

export default connectDB;


// mongoose.connect() is inbuilt to help us connect to mongodb
// process.env is inbuilt to help get variables from .env
