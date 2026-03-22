import { z } from "zod";

export const createTodoSchema = z.object({
    text: z.string().min(1, "Text is required"),
    completed: z.boolean().optional()
});

export const fetchIdParamsSchema = z.object({
    id: z.string().min(24, "Invalid ID")
})