import { configureStore } from '@reduxjs/toolkit'
import birdListReducer from '../features/birdList/birdListSlice'

export const store = configureStore({
  reducer: {
    birdList: birdListReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
