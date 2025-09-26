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
    add: (state, action: PayloadAction<string>) => {
      return {
        ...state,
        list: [
          ...state.list,
          {
            name: action.payload,
            checked: false,
          },
        ],
      }
    },

    remove: (state, action: PayloadAction<string>) => {
      return {
        ...state,
        list: state.list.filter((bird) => bird.name !== action.payload),
      }
    },

    toggle: (state, action: PayloadAction<string>) => {
      return {
        ...state,
        list: state.list.map((bird) => {
          if (bird.name === action.payload) {
            return {
              ...bird,
              checked: !bird.checked,
            }
          }
          return bird
        }),
      }
    },
  },
})

export const { add, remove, toggle } = birdListSlice.actions

export default birdListSlice.reducer
