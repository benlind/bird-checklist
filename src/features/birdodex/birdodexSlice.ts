import { createSlice } from '@reduxjs/toolkit'

export interface State {
  allBirds: {
    name: string
  }[]
}

const initialState: State = {
  allBirds: [
    {
      name: 'Atlantic Puffin',
    },
    {
      name: "Steller's Jay",
    },
  ],
}

export const birdodexSlice = createSlice({
  name: 'birdodex',

  initialState,

  reducers: {},
})

export default birdodexSlice.reducer
