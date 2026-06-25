import express from "express"


import { getUsers,deleteUser,createUser } from "../controllers/user.controller.js"

const router= express.Router()


router.get("/users", getUsers)



router.post("/user", createUser)


router.delete("/user/:id", deleteUser)



export default router;