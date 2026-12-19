
import { success } from "zod"
import AppError from "../errorHandler/appError.js"
import Post from "../models/Post.js"


export const createPost = async (req, res) => {

    const { title, subtitle, content } = req.body

    const post = await Post.create({
        author: req.user._id,
        title: title,
        subtitle: subtitle,
        content: content

    })


    res.status(201).json({
        success: true,
        message: "Post created successfully",
        post: {
            author: post.author,
            post_id: post._id,
            title: post.title,
            subtitle: post.subtitle,
            content: post.content
        }
    })


}

export const getAllPost = async (req, res) => {

    const {page, limit} = req.validated.query

    const skip = (page-1)*limit

    const [posts , totalposts] = await Promise.all([
        Post.find()
            .limit(limit)
            .skip(skip)
            .populate("author", "name")
            .lean(),

        Post.countDocuments()
    ])


    res.json({posts,totalposts})

}


export const getPostById = async(req,res)=>{

    const postId = req.validated.params.id

    const post = await Post.findById(postId).populate("author","name").lean()

    if(!post){
        throw new AppError("Post not found",404)
    }

    res.status(200).json({
        success:true,
        post
    })

}