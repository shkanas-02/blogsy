import express from "express"
import { createPost , getAllPost } from "../controllers/postcontroller.js"
import { validatePost } from "../middleware/validate.js"
import { createpostSchema,listPostQuerySchema } from "../validators/postValidators.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/" ,authMiddleware, validatePost(createpostSchema), createPost)
router.get("/" , validatePost(listPostQuerySchema,"query"), getAllPost)

export default router