import React from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { asyncTodoByIdAtom, deleteAsyncTodoAtom, fetchAsyncTodoByIdAtom, updateAsyncTodoAtom } from './JotaiAsync'
import { useAtom } from 'jotai'
import { deleteSyncTodoAtom, editSyncTodoAtom, getSyncTodoByIdAtom, syncTodoByIdAtom } from './JotaiSync'
import { User } from 'lucide-react'
import { Button, Input, Modal } from 'antd'

const JotaiById = () => {
	const { id } = useParams()
	const location = useLocation()
	const navigator = useNavigate()
	const [todo] = useAtom(asyncTodoByIdAtom)
	const [todo_2] = useAtom(syncTodoByIdAtom)
	const [, getTodo] = useAtom(fetchAsyncTodoByIdAtom)
	const [, get_Todo] = useAtom(getSyncTodoByIdAtom)
	const [, deleteTodoAsync] = useAtom(deleteAsyncTodoAtom)
	const [, deleteTodoSync] = useAtom(deleteSyncTodoAtom)
	const [, editTodoAsync] = useAtom(updateAsyncTodoAtom)
	const [, editTodoSync] = useAtom(editSyncTodoAtom)
	const [isModal, setIsModal] = React.useState(false)
	const [edit, setEdit] = React.useState(false)
	React.useEffect(() => {
		if (location.pathname.includes("/async/")) {
			getTodo(id)
		}
		if (location.pathname.includes("/sync/")) {
			get_Todo(id)
			console.log(todo_2)
		}
	}, [location.pathname])



	return (<div className='min-h-screen py-10'>
		{location.pathname.includes("/sync/") &&
			(<div className='flex flex-col gap-2 justify-center w-fit mx-auto border p-5 rounded-lg border-gray-300 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 items-center'>
				<div className='text-4xl font-semibold flex gap-2 items-center'><User className='text-green-500' /> {todo_2?.name}</div>
				<p className='text-gray-400'>{todo_2?.id}</p>
				<div className='w-full flex gap-5 justify-center items-center'>
					<Button danger size='large' onClick={() => { deleteTodoSync(id), navigator(-1) }}>Delete</Button>
					<Button color='orange' variant='outlined' size='large' onClick={() => { setIsModal(true), setEdit(todo_2) }}>Edit</Button>
				</div>
			</div>)}

		<Modal open={isModal} footer={null} onCancel={() => setIsModal(false)} title={"Edit Todo"}>
			<form className='flex w-full flex-col gap-2' onSubmit={async (e) => { e.preventDefault(), setIsModal(false), location.pathname.includes("/async/") ? (editTodoAsync({ id: edit?.id, name: e.target.name.value }).then(() => getTodo(id))) : (editTodoSync({ id: edit?.id, name: e.target.name.value }), get_Todo(id)), e.target.reset() }}>
				<Input placeholder="Todo Name" name='name' defaultValue={edit?.name} required />
				<div className='flex justify-end gap-4`'>
					<Button danger onClick={() => setIsModal(false)}>Cancel</Button>
					<Button type='primary' htmlType='submit'>Submit</Button>
				</div>
			</form>
		</Modal>

		{location.pathname.includes("/async/") &&
			(<div className='flex flex-col gap-2 justify-center w-fit mx-auto border p-5 rounded-lg border-gray-300 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 items-center'>
				<div className='text-4xl font-semibold flex gap-2 items-center'><User className='text-green-500' /> {todo?.name}</div>
				<p className='text-gray-400'>{todo?.id}</p>
				<div className='w-full flex gap-5 justify-center items-center'>
					<Button danger size='large' onClick={() => { deleteTodoAsync(id), navigator(-1) }}>Delete</Button>
					<Button color='orange' variant='outlined' size='large' onClick={() => { setIsModal(true), setEdit(todo) }}>Edit</Button>
				</div>
			</div>)}
	</div>)
}

export default JotaiById