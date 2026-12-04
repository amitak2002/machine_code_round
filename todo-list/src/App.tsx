import { useState, useContext } from 'react'
import './App.css'
import { ToDoContext } from "./globalContext/todoContext.jsx"

function App() {

  const globalObject: any = useContext(ToDoContext)
  const { state, addToDo, removeTodo } = globalObject

  //state
  const [todo, setTodo] = useState("")
  const [updateId, setUpdateId] = useState(null)
  const [updateValue, setUpdateValue] = useState("")

  console.log("globalObject is : ", globalObject)

  return (
    <div>
      <div className='input-field'>
        <label htmlFor="add-todo" >Add Todo</label>
        <input
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          id="add-todo"
          className='input-text'

        />
        <button
          type='submit'
          title='Add'
          className='button-add-todo'
          onClick={() => {
            globalObject?.addToDo({ id: Date.now(), todo: todo, complete: false })
            setTodo("")
          }}
        >Add</button>
      </div>
      <div>
        {state?.map((todo: any) => (
          <div key={todo?.id} className='todo-list'>
            <h2 style={{ color: todo?.complete ? "red" : "black" }}>{todo?.todo}</h2>
            {todo.id == updateId && (
              <input
                type='text'
                value={updateValue ?? ""}
                onChange={(e) => setUpdateValue(e?.target?.value)}

              />
            )}
            <button
              type='button'
              onClick={() => globalObject?.removeTodo(todo?.id)}
            >X</button>
            {(!todo?.complete && !updateId) && (
              <button
                type='button'
                onClick={() => globalObject?.updateTodo({ ...todo, complete: true }, todo?.id)}
              >Done</button>
            )}
            {
              (updateId && !todo?.complete) && (
                <button
                  type='button'
                  onClick={() => {
                    globalObject?.updateTodo({ ...todo, todo: updateValue }, todo?.id)
                    setUpdateId(null)
                    setUpdateValue("")
                  }}
                >update</button>
              )
            }
            {(!updateId && !todo?.complete) && (
              <button
                type='button'
                onClick={() => {
                  setUpdateId(todo?.id)
                  setUpdateValue(todo?.todo)
                }}
              >edit</button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
