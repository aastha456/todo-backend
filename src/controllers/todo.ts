import { Request, Response, NextFunction} from "express";
import * as todoService from "../services/todo";

export const fetchAll = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
      const response = await todoService.fetchAll();
      res.status(200).json({
        data: response
      })
    } catch (error){
        next(error);

    }
}
export const createTodo = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const data = req.body;
        const response = await todoService.create(data);
        res.status(201).json({
            data: response
        })

    } catch(error){
        next(error)
    }
}

export const fetchTodoById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
      const id = String(req.params.id);
      const response = await todoService.fetchTodoById(id);
      res.status(200).json({
        data: response
      })
    } catch (error){
        next(error);

    }
}

export const deleteTodoById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const id = String(req.params.id);
        const response = await todoService.deleteTodoById(id)
        res.status(200).json({
            data: response
        })

    }catch(error){
        next(error);
    }

}

export const updateTodoById = async (
    req: Request,
    res: Response,
    next: NextFunction

) => {
    try {
        const id = String(req.params.id);
        const data = req.body;
        const response = await todoService.updateTodoById(id,data)
        res.status(200).json({
            data: response
        })

    }catch(error){
        next(error);
    }
}

