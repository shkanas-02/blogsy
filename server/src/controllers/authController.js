import jwt from "jsonwebtoken"
import bycrypt from "bcryptjs"
import User from "../models/User.js"
import AppError from "../errorHandler/appError.js"




export const register = async (req, res) => {

    const { name, email, password } = req.body

    if (typeof password !=="string" || password.length < 8) {
        throw new AppError("Password must be greater then 8 ", 400)
    }

    const hashedPassword = await bycrypt.hash(password, 10)

    const user = await User.create({
        name: name,
        email: email,
        password: hashedPassword

    })

    res.status(201).json(
        {
            Success: true,
            message: "Register Successfull",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt

            }
        }
    )
}

export const login = async (req, res) => {

    const { email, password } = req.body

    if ( typeof !email==="string" || !email ||  typeof !password ==="string" || !password) {
        throw new AppError("Invalid email or password", 400)
    }

    const user = await User.findOne({
        email:email.trim().toLowerCase()
    }).select("+password")

    if (!user) {
        throw new AppError("Invalid email or password", 400)
    }

    const isPassword = await bycrypt.compare(password, user.password)

    if (!isPassword) {
        throw new AppError("Invalid email or password", 400)
    }

    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    )

    res.status(200).json(
        {
            Success: true,
            token: token,
            message: "Login Successfull",
            user: {

                id: user._id,
                name:user.name,
                email: user.email
            }
        }
    )

}