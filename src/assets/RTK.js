import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

export const GetRedux = createAsyncThunk('redux/GetRedux', async () => {
	const { data } = await axios.get('http://localhost:3000/data')
	return data
})

export const AddRedux = createAsyncThunk('redux/AddRedux', async data => {
	await axios.post('http://localhost:3000/data', data)
})

export const DeleteRedux = createAsyncThunk('redux/DeleteRedux', async id => {
	await axios.delete(`http://localhost:3000/data/${id}`)
})

export const EditRedux = createAsyncThunk('redux/EditRedux', async data => {
	await axios.put(`http://localhost:3000/data/${data.id}`, data)
})

export const CheckRedux = createAsyncThunk('redux/CheckRedux', async data => {
	await axios.patch(`http://localhost:3000/data/${data.id}`, {
		completed: !data.completed,
	})
})

export const Redux = createSlice({
	name: 'redux',
	initialState: {
		data: [],
		error: null,
		data_sync: [],
	},
	reducers: {
		addRedux: (state, action) => {
			state.data_sync = [...state.data_sync, action.payload]
		},
		deleteRedux: (state, action) => {
			state.data_sync = state.data_sync.filter(item => item.id !== action.payload)
		},
		editRedux: (state, action) => {
			state.data_sync = state.data_sync.map(item =>
				item.id === action.payload.id ? action.payload : item
			)
		},
		checkRedux: (state, action) => {
			state.data_sync = state.data_sync.map(item =>
				item.id === action.payload.id
					? { ...item, completed: !item.completed }
					: item
			)
		},
	},
	extraReducers: builder => {
		builder
			.addCase(GetRedux.fulfilled, (state, action) => {
				state.data = action.payload
			})
			.addCase(GetRedux.rejected, (state, action) => {
				state.error = action.error.message
			})
			.addCase(AddRedux.rejected, (state, action) => {
				state.error = action.error.message
			})
			.addCase(DeleteRedux.rejected, (state, action) => {
				state.error = action.error.message
			})
			.addCase(EditRedux.rejected, (state, action) => {
				state.error = action.error.message
			})
			.addCase(CheckRedux.rejected, (state, action) => {
				state.error = action.error.message
			})
	},
})

export default Redux.reducer
export const { addRedux, deleteRedux, editRedux, checkRedux } = Redux.actions