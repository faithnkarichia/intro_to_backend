import dotenv from "dotenv"
import app from "./app.js"
import connectDB from "./config/database.js"


dotenv.config()
// this will read the variables in the .env file and make them available as process.env. dadada


connectDB().then(()=>{
    app.listen(process.env.PORT, ()=>{
        console.log(`server running on port ${process.env.PORT}`);
        
    })
})
