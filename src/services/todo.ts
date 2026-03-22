import TodoModel from "../models/todo";
import { TodoRequest } from "../interfaces/todo";

interface NotFoundError {
    message: string,
    status: number
}

export const create = async(data: TodoRequest) => {
    const todo = await TodoModel.create(data);
    return todo;
}

export const fetchAll = async() => {
    return await TodoModel.find();
}

export const fetchTodoById = async (id: string) => {
    const todo = await TodoModel.findById(id);
    const notFoundError: NotFoundError = {
        message: "Todo Not Found",
        status: 404
    };
    if (!todo) throw notFoundError;

    return todo;

}

export const deleteTodoById = async (id: string) => {
    const todo = await TodoModel.findByIdAndDelete(id);
    const notFoundError: NotFoundError = {
        message: "Todo Not Found",
        status: 404
    };
     if (!todo) throw notFoundError;

    return todo;


}

export const updateTodoById = async (id: string, data: TodoRequest) => {
    const todo = await TodoModel.findByIdAndUpdate(id, data, {new: true});
    const notFoundError: NotFoundError = {
        message: "Todo Not Found",
        status: 404
    };
    if (!todo) throw notFoundError;

    return todo;

}