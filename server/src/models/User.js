import mongoose from "mongoose"


const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
            trim: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: [true, "Pasword is required"],
            minlength: 8,
            select: false


        }
    },
    {timestamps:true}

)

const User = mongoose.model("User",userSchema)
export default User;