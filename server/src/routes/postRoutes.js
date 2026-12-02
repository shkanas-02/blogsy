import express from "express"
import { createPost } from "../controllers/postcontroller.js"
import { validatePost } from "../middleware/validate.js"
import { createpostSchema } from "../validators/postValidators.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/" ,authMiddleware, validatePost(createpostSchema), createPost)


export default router