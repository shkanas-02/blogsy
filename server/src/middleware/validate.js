import AppError from "../errorHandler/appError.js"


export const validatePost = (schema)=>(req,res,next)=>{

    const result =schema.safeParse(req.body ?? {})

    if(!result.success){

        const message = result.error.issues.map((i)=>i.message).join(", ")
        throw new AppError(message,400)

    }

    req.body = result.data
    next()


}