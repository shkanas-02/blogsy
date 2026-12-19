import { z } from "zod"

export const createpostSchema = z.object({

    title: z
        .string("Title is required")
        .trim()
        .min(3, "Title must be greater then 3 characters")
        .max(100, "Title cannot be exceeded more then 100 characters"),

    subtitle: z
        .string()
        .trim()
        .min(3, "Subtitle must be greater then 3 characters")
        .max(100, "Subtitle cannot be exceeded more then 100 characters")
        .optional(),

    content: z
        .string("Description  is required")
        .trim()
        .min(200, "Description must be greater then 200 characters")
        .max(1000, "Description cannot be exceeded more then 1000 characters"),

})



export const listPostQuerySchema = z.object({

    page: z
        .coerce.number().int().min(1).default(1),

    limit: z
        .coerce.number().int().min(1).max(10).default(5)

})


export const postIdParamsSchema = z.object({
    id:z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid post id")
})