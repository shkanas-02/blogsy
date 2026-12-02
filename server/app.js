import globalError from "./src/errorHandler/globalError.js"
import cors from "cors"
import express from "express"
import authroutes from "./src/routes/authRoutes.js"
import { authMiddleware } from "./src/middleware/authMiddleware.js"
import postRoutes from "./src/routes/postRoutes.js"

const app = express()

app.use(express.json())

app.use(cors(
    {
        origin: ""
    }
))

app.use("/api/auth", authroutes)


app.use("/api/post", postRoutes)



app.get("/api",(req,res)=>{
    res.json("Hello from server")
    console.log("User:",req.user._id)
})




app.use(globalError)

export default app