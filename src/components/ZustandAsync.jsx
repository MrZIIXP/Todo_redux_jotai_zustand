import React, { useEffect, useState } from 'react'
import { create } from 'zustand'
import axios from 'axios'

const useTodoStore = create((set, get) => ({
  todos: [],
  errors: null,
  isLoading: false,

  fetchTodos: async () => {
    set({ isLoading: true, errors: null })
    try {
      const { data } = await axios.get("http://localhost:3000/data")
      set({ todos: data, errors: null })
    } catch (error) {
      set({ errors: error })
    } finally {
      set({ isLoading: false })
    }
  },

  addTodo: async (newTodo) => {
    try {
      await axios.post("http://localhost:3000/data", newTodo)
      set({ errors: null })
      const currentTodos = get().todos
      set({ todos: [...currentTodos, { ...newTodo, id: Date.now() }] })
    } catch (error) {
      set({ errors: error })
    }
  },

  updateTodo: async (updatedTodo) => {
    try {
      await axios.put(`http://localhost:3000/data/${updatedTodo.id}`, updatedTodo)
      set({ errors: null })
      const currentTodos = get().todos
      set({
        todos: currentTodos.map(todo =>
          todo.id === updatedTodo.id ? updatedTodo : todo
        )
      })
    } catch (error) {
      set({ errors: error })
    }
  },

  deleteTodo: async (id) => {
    try {
      await axios.delete(`http://localhost:3000/data/${id}`)
      set({ errors: null })
      const currentTodos = get().todos
      set({ todos: currentTodos.filter(todo => todo.id !== id) })
    } catch (error) {
      set({ errors: error })
    }
  },

  toggleTodo: (id) => {
    const currentTodos = get().todos
    const todo = currentTodos.find(t => t.id === id)
    if (todo) {
      const updatedTodo = { ...todo, completed: !todo.completed }
      get().updateTodo(updatedTodo)
    }
  }
}))

const TodoItem = ({ todo, onEdit, onDelete, onToggle }) => (
  <div className={`flex items-center justify-between p-4 rounded-lg border ${todo.completed
      ? 'bg-green-50 border-green-200'
      : 'bg-white border-gray-200 hover:shadow-md transition-shadow'
    }`}>
    <div className="flex items-center space-x-4 flex-1">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
      />
      <div className="flex-1">
        <span className={`block text-lg font-medium ${todo.completed ? 'text-gray-500 line-through' : 'text-gray-800'
          }`}>
          {todo.name}
        </span>
        <span className="text-sm text-gray-600">Age: {todo.age}</span>
      </div>
    </div>

    <div className="flex space-x-2">
      <button
        onClick={() => onEdit(todo)}
        className="p-2 text-blue-500 hover:bg-blue-100 rounded-lg transition-colors"
        title="Edit"
      >
        ✏️
      </button>
      <button
        onClick={() => onDelete(todo.id)}
        className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
        title="Delete"
      >
        🗑️
      </button>
    </div>
  </div>
)

const Zustand = () => {
  const {
    todos,
    errors,
    isLoading,
    fetchTodos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo
  } = useTodoStore()

  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [editingTodo, setEditingTodo] = useState(null)
  const [formData, setFormData] = useState({ name: '', age: '' })

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  useEffect(() => {
    if (editingTodo) {
      setFormData({ name: editingTodo.name, age: editingTodo.age })
    } else {
      setFormData({ name: '', age: '' })
    }
  }, [editingTodo])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingTodo) {
      updateTodo({ ...editingTodo, ...formData })
    } else {
      addTodo({ ...formData, completed: false })
    }
    closeDrawer()
  }

  const openDrawer = (todo = null) => {
    setEditingTodo(todo)
    setIsDrawerOpen(true)
  }

  const closeDrawer = () => {
    setIsDrawerOpen(false)
    setEditingTodo(null)
    setFormData({ name: '', age: '' })
  }

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const completedTodos = todos.filter(todo => todo.completed)
  const activeTodos = todos.filter(todo => !todo.completed)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className=" text-lg">Loading todos...</p>
        </div>
      </div>
    )
  }

  if (errors) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-lg p-8 shadow-xl text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-700 mb-6">{errors.message}</p>
          <button
            onClick={fetchTodos}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">📝 Zustand Todo List</h1>
          <div className="flex justify-center space-x-6 text-white">
            <span className="bg-blue-500 px-3 py-1 rounded-full">Total: {todos.length}</span>
            <span className="bg-green-500 px-3 py-1 rounded-full">Completed: {completedTodos.length}</span>
            <span className="bg-orange-500 px-3 py-1 rounded-full">Active: {activeTodos.length}</span>
          </div>
        </header>

        <div className="flex space-x-4 mb-8 justify-center">
          <button
            onClick={() => openDrawer()}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <span>➕</span>
            <span>Add New Todo</span>
          </button>
          <button
            onClick={fetchTodos}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <span>🔄</span>
            <span>Refresh</span>
          </button>
        </div>

        <div className="space-y-6">
          {activeTodos.length > 0 && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Active Tasks ({activeTodos.length})
              </h3>
              <div className="space-y-3">
                {activeTodos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onEdit={openDrawer}
                    onDelete={deleteTodo}
                    onToggle={toggleTodo}
                  />
                ))}
              </div>
            </div>
          )}

          {completedTodos.length > 0 && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Completed ({completedTodos.length})
              </h3>
              <div className="space-y-3">
                {completedTodos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onEdit={openDrawer}
                    onDelete={deleteTodo}
                    onToggle={toggleTodo}
                  />
                ))}
              </div>
            </div>
          )}

          {todos.length === 0 && (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-600 text-lg">No todos yet! Add your first todo above.</p>
            </div>
          )}
        </div>

        {isDrawerOpen && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={closeDrawer}
          >
            <div
              className="bg-white rounded-lg shadow-xl w-full max-w-md p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {editingTodo ? 'Edit Todo' : 'Add New Todo'}
                </h2>
                <button
                  onClick={closeDrawer}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Task Name:
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter task name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                    Age:
                  </label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter age"
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition-colors"
                  >
                    {editingTodo ? 'Update' : 'Add'} Todo
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Zustand