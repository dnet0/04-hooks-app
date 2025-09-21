import z from "zod";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TaskState{
    todos: Todo[];
    length: number;
    completed: number;
    pending: number;
}

const TaskSchema = z.object({
    id: z.number(),
    text: z.string(),
    completed: z.boolean(),  
})
const TodoSchema = z.object({
    todos: z.array(TaskSchema),
    length: z.number(),
    completed: z.number(),
    pending: z.number(),
});
        


export type TaskAction = 
    {type: 'ADD_TODO', payload: string}
    | {type: 'TOGGLE_TODO', payload: number}
    | {type: 'DELETE_TODO', payload: number}

export const getTasksInitialState = (): TaskState => {
    const localStorageState = localStorage.getItem('tasks-state');

    if(!localStorageState){
        return {
            todos: [],
            length: 0,
            completed: 0,
            pending:0
        }
    }

    const result = TodoSchema.safeParse(JSON.parse(localStorageState));
    console.log(result)
    if(result.error){
        console.log(result.error);
        return {
            todos: [],
            length: 0,
            completed: 0,
            pending:0
        }
    }

    return result.data;
}


export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {    

    switch (action.type){
        case 'ADD_TODO': {
            const newTodo:Todo = {
            id: Date.now(),
            text: action.payload.trim(),
            completed: false
            }       

            return {
                ...state,
                length: state.length + 1,
                pending: state.pending + 1,
                todos: [...state.todos, newTodo]
            };
        }
        case 'TOGGLE_TODO': {
            const newTodos = state.todos.map(todo => {
                if(todo.id === action.payload){
                    return {...todo, completed: !todo.completed};
                }
                return todo;
            });

            const updateCompleted = newTodos.filter(todo => todo.completed);
            const updatePending = newTodos.filter(todo => !todo.completed);
            return {
                ...state,
                pending: updatePending.length,
                completed: updateCompleted.length,
                todos: newTodos
            };        
        }
        case 'DELETE_TODO': {
            const newTodos = state.todos.filter(todo => todo.id !== action.payload);

            const updateCompleted = newTodos.filter(todo => todo.completed);
            const updatePending = newTodos.filter(todo => !todo.completed);
            return {
                length: newTodos.length,
                completed: updateCompleted.length,
                pending: updatePending.length,
                todos: newTodos
            };        
        }
        default:{

            return state;
        }
    }

  return state;
}
