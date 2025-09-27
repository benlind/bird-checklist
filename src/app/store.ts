import { configureStore } from '@reduxjs/toolkit'
import birdListReducer from '../features/birdList/birdListSlice'
import birdodexReducer from '../features/birdodex/birdodexSlice'

export const store = configureStore({
  reducer: {
    birdList: birdListReducer,
    birdodex: birdodexReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
