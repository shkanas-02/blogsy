import AppError from "../errorHandler/appError.js"
import jwt from "jsonwebtoken"
import User from "../models/User.js"


export const authMiddleware = async (req, res, next) => {


    const header = req.headers.authorization

    if (!header || !header.startsWith("Bearer ")) {

        throw new AppError("Unauthorized User", 401)
    }

    const token = header.split(" ")[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await User.findById(decoded.id)

    if (!user) {

        throw new AppError(" User not exists", 401)
    }

    req.user = user

    next()

}