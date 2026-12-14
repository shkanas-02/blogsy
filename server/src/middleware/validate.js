import AppError from "../errorHandler/appError.js"

export const validatePost = (schema, source = "body") => (req, res, next) => {

    const result = schema.safeParse(req[source] ?? {})

    if (!result.success) {

        const message = result.error.issues.map((i) => i.message).join(", ")
        throw new AppError(message,404)
    }

    if (source === "body") {
        req.body = result.data
    }
    else {

        req.validated = { ...req.validated, [source]: result.data }
    }

    next()

}
