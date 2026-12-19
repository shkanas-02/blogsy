import express from "express"
import { createPost , getAllPost,getPostById } from "../controllers/postController.js"
import { validatePost } from "../middleware/validate.js"
import { createpostSchema,listPostQuerySchema,postIdParamsSchema } from "../validators/postValidators.js"
import { authMiddleware } from "../middleware/authMiddleware.js"
import { validate } from "zod"

const router = express.Router()

router.post("/" ,authMiddleware, validatePost(createpostSchema), createPost)
router.get("/" , validatePost(listPostQuerySchema,"query"), getAllPost)
router.get("/:id" , validatePost(postIdParamsSchema,"params"),getPostById)
export default router