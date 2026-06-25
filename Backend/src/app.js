import express from "express"
import userRoutes from "./routes/user.routes.js"


const app= express()  
app.use(express.json());     

app.get("/", (req,res)=>{
    res.send("hello faith")
})
app.use("/", userRoutes)


   
export default app;