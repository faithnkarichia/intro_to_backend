* This is a project for learning how to code backend with node
* these are the folders that i need
## routes
* this is where i define the routes
> eg  const router= express.Router 
const user= router.get("/users", getgetUsers)

so the getUsers we are importing it from the controller
## controllers
inside the controlller we write the getUser route logic
>eg  const getUser=async (req,res)=>{
const users= await User.find()
res.json(users)
}
## models
* inside the models is where now we define the data that the user should have and the type of data among other details
 