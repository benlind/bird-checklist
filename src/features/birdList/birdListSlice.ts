import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface BirdListState {
  list: {
    name: string
    checked: boolean
  }[]
}

const initialState: BirdListState = {
  list: [
    {
      name: 'Belted Kingfisher',
      checked: false,
    },
    {
      name: 'Mountain Chickadee',
      checked: true,
    },
  ],
}

export const birdListSlice = createSlice({
  name: 'birdList',

  initialState,

  reducers: {
    add: (
      state,
      action: PayloadAction<{ name: string; checked?: boolean }>,
    ) => {
      state.list.push({
        name: action.payload.name,
        checked: action.payload.checked ?? false,
      })
    },

    remove: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter((bird) => bird.name !== action.payload)
    },

    toggle: (state, action: PayloadAction<string>) => {
      const bird = state.list.find((bird) => bird.name === action.payload)
      if (bird) {
        bird.checked = !bird.checked
      }
    },
  },
})

export const { add, remove, toggle } = birdListSlice.actions

export default birdListSlice.reducer
