import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, settodos] = useState([])
  const [showfinised, setshowfinised] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      settodos(todos)
    }
  }, [])

  const saveTOLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toogleFinished = (e) => {
    setshowfinised(!showfinised)
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => item.id !== id)
    settodos(newTodos)
    saveTOLS()
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => item.id !== id)
    settodos(newTodos)
    saveTOLS()
  }

  const handleAdd = () => {
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveTOLS()
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => item.id === id)
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    settodos(newTodos)
    saveTOLS()
  }

  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-5 rounded-2xl p-5 min-h-[80vh] md:w-[45%]"
        style={{
          background: 'rgba(255, 255, 255, 0.55)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.75)',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)'
        }}>
        <div className="addtodo my-5 flex flex-col gap-4">
          <h1 className='font-bold text-center text-3xl text-black'>iTodo-Manage Your Tasks</h1>
          <h2 className='text-2xl font-bold text-black'>Add a Todo</h2>
          <div className="flex gap-2">
            <input onChange={handleChange} value={todo} type="text"
              className='w-full bg-white/80 px-5 py-2 border border-slate-200 rounded-full shadow-inner focus:outline-none focus:ring-2 focus:ring-slate-400 text-black' />
            <button onClick={handleAdd} disabled={todo.length <= 3}
              className='bg-slate-600 hover:bg-slate-800 disabled:bg-slate-300 px-5 py-2 text-sm font-bold text-white rounded-full transition-colors'>Save</button>
          </div>
        </div>
        <input className='my-4 accent-slate-500' id='show' onChange={toogleFinished} type="checkbox" checked={showfinised} />
        <label className='mx-2 text-black text-sm' htmlFor="show">Show Finished</label>
        <div className='h-[1px] bg-slate-200 w-[90%] mx-auto my-2'></div>
        <h2 className='text-2xl font-bold text-black'>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className='m-5 text-slate-400 text-center text-sm'>No todos to display</div>}
          {todos.map(item => {
            return (showfinised || !item.isCompleted) && (
              <div key={item.id} className="todo flex my-3 justify-between rounded-xl px-4 py-3 border border-slate-100 hover:border-slate-200 transition-all"
                style={{
                  background: 'rgba(255,255,255,0.6)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 1px 6px rgba(0,0,0,0.04)'
                }}>
                <div className='flex gap-5 items-center'>
                  <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} className="checkbox accent-slate-500" />
                  <div className={item.isCompleted ? "line-through text-gray-400" : "text-black"}>{item.todo}</div>
                </div>
                <div className="buttons flex h-full">
                  <button onClick={(e) => handleEdit(e, item.id)}
                    className='bg-slate-500 hover:bg-slate-700 p-2 py-1 text-sm font-bold text-white rounded-lg mx-1 transition-colors'><FaEdit /></button>
                  <button onClick={(e) => handleDelete(e, item.id)}
                    className='bg-rose-400 hover:bg-rose-600 p-2 py-1 text-sm font-bold text-white rounded-lg mx-1 transition-colors'><MdDelete /></button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default App