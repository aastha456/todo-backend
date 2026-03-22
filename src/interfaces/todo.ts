export interface Todo {
    text: string,
    completed?: boolean;
}

export interface TodoRequest extends Omit<Todo, "id">{};