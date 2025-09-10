const asyncTodosAtom = atom([])
const asyncLoadingAtom = atom(false)
export const asyncTodoByIdAtom = atom(null)
export const asyncTodoByIdLoadingAtom = atom(false)


const API_BASE_URL = "http://37.27.29.18:8001/api/categories"

export const fetchAsyncTodosAtom = atom(null, async (get, set) => {
	set(asyncLoadingAtom, true)
	try {
		const response = await axios.get(`${API_BASE_URL}`)
		set(asyncTodosAtom, response.data.data)
	} finally {
		set(asyncLoadingAtom, false)
	}
})

export const addAsyncTodoAtom = atom(null, async (get, set, newTodo) => {
	set(asyncLoadingAtom, true)
	try {
		await axios.post(`${API_BASE_URL}`, newTodo)
		const response = await axios.get(`${API_BASE_URL}`)
		set(asyncTodosAtom, response.data.data)
	} finally {
		set(asyncLoadingAtom, false)
	}
})

export const deleteAsyncTodoAtom = atom(null, async (get, set, id) => {
	set(asyncLoadingAtom, true)
	try {
		await axios.delete(`${API_BASE_URL}?id=${id}`)
		const response = await axios.get(`${API_BASE_URL}`)
		set(asyncTodosAtom, response.data.data)
	} finally {
		set(asyncLoadingAtom, false)
	}
})

export const updateAsyncTodoAtom = atom(null, async (get, set, updatedTodo) => {
	set(asyncLoadingAtom, true)
	try {
		await axios.put(`${API_BASE_URL}`, updatedTodo)
		const response = await axios.get(`${API_BASE_URL}`)
		set(asyncTodosAtom, response.data.data)
	} finally {
		set(asyncLoadingAtom, false)
	}
})

export const fetchAsyncTodoByIdAtom = atom(null, async (get, set, id) => {
	set(asyncTodoByIdLoadingAtom, true)
	try {
		const response = await axios.get(`${API_BASE_URL}/${id}`)
		set(asyncTodoByIdAtom, response.data.data)
	} finally {
		set(asyncTodoByIdLoadingAtom, false)
	}
})

import { Button, Input, Modal } from 'antd'
import axios from 'axios'
import { atom, useAtom } from 'jotai'
import React from 'react'
import { Link } from 'react-router-dom'

const JotaiAsync = () => {
	const [todo] = useAtom(asyncTodosAtom)
	const [, getTodo] = useAtom(fetchAsyncTodosAtom)
	const [, addTodo] = useAtom(addAsyncTodoAtom)
	const [, deleteTodo] = useAtom(deleteAsyncTodoAtom)
	const [, editingTodo] = useAtom(updateAsyncTodoAtom)
	const [isModal, setIsModal] = React.useState(false)
	const [activeTab, setActiveTab] = React.useState("add")
	const [edit, setEdit] = React.useState({})

	React.useEffect(() => {
		getTodo()
	}, [getTodo])

	return (<div className='min-h-screen p-4'>
		<header className="text-center mb-8">
			<h1 className="text-4xl font-bold text-gray-800 mb-4">📝 Jotai Todo List</h1>
			<div className="flex justify-center space-x-6">
				<span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">Total: {todo?.length}</span>
			</div>
		</header>

		<div className="flex space-x-4 mb-8 justify-center">
			<button
				onClick={() => { setActiveTab("add"), setIsModal(true) }}
				className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors"
			>
				<span>➕</span>
				<span>Add New Todo</span>
			</button>
		</div>

		{todo.length > 0 && <ul className="grid grid-cols-1 w-1/3 mx-auto gap-4">
			{todo.map((todo) => (
				<li
					key={todo.id}
					className="bg-white rounded-lg shadow-md p-4 flex min-w-fit w-full items-center justify-between"
				>
					<div className="flex items-center space-x-4">
						<div className="flex gap-3 items-center">
							<Link to={`/jotai/async/${todo.id}`}>ℹ️</Link>
							<span className={`text-lg font-medium truncate text-black`}>{todo.name}</span>
						</div>
					</div>
					<div className="flex space-x-2">
						<button
							onClick={() => { setActiveTab("edit"), setIsModal(true), setEdit(todo) }}
							className="p-2 text-blue-500 hover:bg-blue-100 rounded-lg transition-colors"
							title="Edit"
						>
							✏️
						</button>
						<button
							onClick={() => deleteTodo(todo.id)}
							className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
							title="Delete"
						>
							❌
						</button>
					</div>
				</li>
			))}
		</ul>}

		<Modal open={isModal} footer={null} onCancel={() => setIsModal(false)} title={activeTab === "add" ? "Add New Todo" : "Edit Todo"}>
			{activeTab === "add" && <form className='flex w-full flex-col gap-2' onSubmit={(e) => { e.preventDefault(), setIsModal(false), addTodo({ name: e.target.name.value }), e.target.reset() }}>
				<Input placeholder="Todo Name" name='name' required />
				<div className='flex justify-end gap-4`'>
					<Button danger onClick={() => setIsModal(false)}>Cancel</Button>
					<Button type='primary' htmlType='submit'>Submit</Button>
				</div>
			</form>}
			{activeTab === "edit" && <form className='flex w-full flex-col gap-2' onSubmit={(e) => { e.preventDefault(), setIsModal(false), editingTodo({ id: edit.id, name: e.target.name.value }), e.target.reset() }}>
				<Input placeholder="Todo Name" name='name' required defaultValue={edit?.name} />
				<div className='flex justify-end gap-4`'>
					<Button danger onClick={() => setIsModal(false)}>Cancel</Button>
					<Button type='primary' htmlType='submit'>Submit</Button>
				</div>
			</form>}
		</Modal>

	</div >)

}

export default JotaiAsync