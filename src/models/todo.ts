import mongoose, {Schema, Document} from "mongoose";
import { Todo } from "../interfaces/todo"

export interface ITodo extends Todo, Document {};

const todoSchema = new Schema<ITodo>({
    text: {
        type: String,
        required: true
    },
    completed : {
        type: Boolean,
        default: false
        
    },
},
{
    timestamps: true
});
const TodoModel = mongoose.model<ITodo>("Todo", todoSchema);
export default TodoModel;

