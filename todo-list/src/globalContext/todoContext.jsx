import { createContext } from "react";
import { useState  } from "react";



export const ToDoContext = createContext({})


export const ToDoContextProvider = ({children}) => {

    const [state , setState] = useState([{id : 1 , todo : "Coading" , complete : false}])

    const addToDo = (data) => {
        setState(prev => ([...prev , data]))
    }

    const removeTodo = (id) => {
        let filterData = state?.filter((todo) => todo?.id != id)
        setState(filterData)
    }
    
    const updateTodo = (data , id) => {
        let updatedTodo = state?.map((todo) => (todo?.id != id ? todo : {...todo , ...data}))
        setState(updatedTodo)
    }


    return (
        <ToDoContext.Provider value={{state , setState , addToDo , removeTodo , updateTodo}}>
            {children}
        </ToDoContext.Provider>
    )
}