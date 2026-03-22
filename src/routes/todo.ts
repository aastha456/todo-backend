import {Router} from "express";
import * as todoController from "../controllers/todo"
import {validateQueryParams, validateRequestBody, validateRequestParams} from "../middlewares/validation";
import { createTodoSchema, fetchIdParamsSchema} from "../schemas/todo"

const router = Router();
//no id is required in this route so validateQueryParams is not necessary 
router.get("/", todoController.fetchAll);

router.post ("/", validateRequestBody(createTodoSchema), todoController.createTodo);

router.get("/:id", validateRequestParams(fetchIdParamsSchema), todoController.fetchTodoById);

router.put("/:id", validateRequestParams(fetchIdParamsSchema), validateRequestBody(createTodoSchema), todoController.updateTodoById);

router.delete("/:id", validateRequestParams(fetchIdParamsSchema), todoController.deleteTodoById);



export default router;
