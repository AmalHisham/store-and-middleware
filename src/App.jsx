import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from './store/actions/counterActions'
import { addTodo, toggleTodo, deleteTodo } from './store/actions/todosActions'
import './App.css'

function App() {
  const dispatch = useDispatch()
  const count = useSelector((state) => state.counter.count)
  const todos = useSelector((state) => state.todos.items)
  const [input, setInput] = useState('')

  const handleAddTodo = (e) => {
    e.preventDefault()
    if (input.trim()) {
      dispatch(addTodo(input.trim()))
      setInput('')
    }
  }

  return (
    <div className="app">



      {/* Counter */}
      <section className="card">
        <h2>Counter</h2>
        <p className="count">{count}</p>
        <div className="btn-row">
          <button onClick={() => dispatch(decrement())}>−</button>
          <button onClick={() => dispatch(reset())}>Reset</button>
          <button onClick={() => dispatch(increment())}>+</button>
        </div>
      </section>

      {/* Todos */}
      <section className="card">
        <h2>Todos</h2>
        <form onSubmit={handleAddTodo} className="todo-form">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a todo…"
          />
          <button type="submit">Add</button>
        </form>
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.done ? 'done' : ''}>
              <span onClick={() => dispatch(toggleTodo(todo.id))}>{todo.text}</span>
              <button className="del" onClick={() => dispatch(deleteTodo(todo.id))}>✕</button>
            </li>
          ))}
          {todos.length === 0 && <li className="empty">No todos yet.</li>}
        </ul>
      </section>
    </div>
  )
}

export default App
