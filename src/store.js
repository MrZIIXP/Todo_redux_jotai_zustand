import { configureStore } from '@reduxjs/toolkit'
import { Redux } from './assets/RTK'

export const store = configureStore({
	reducer: {
		redux: Redux.reducer,
	},
})
