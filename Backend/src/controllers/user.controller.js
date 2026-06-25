import User from "../models/user.models.js"

export const getUsers= async (req,res)=>{
    const users= await User.find()
    res.json(users)
}



export const createUser= async (req,res)=>{
    const newUser= await User.create(req.body)
    res.json(newUser)
}


export const deleteUser= async (req,res)=>{
const {id}= req.params

await User.findByIdAndDelete(id)
res.json({message: "user deleted"})
}