import mongoose from "mongoose"

const postSchema = new mongoose.Schema(
    {
        title:{
            required: [true, "Title is required"],
            type: String,
            trim: true,
            minlength: [3, "Title must be at least 3 characters"],
            maxlength: [150, "Title can't exceed 150 characters"]

        },
        subtitle:{
            type: String,
            trim: true
        },
        content: {
            required: [true,"Description is required"],
            trim: true,
            type: String,
            minlength:[100,"Content must be more then 100 characters"],
            maxlength:[1500,"Content cannot exceed more then 400 characters"]
        },
        author:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },

    { timestamps: true }
)


const Post = mongoose.model("Post", postSchema)

export default Post;