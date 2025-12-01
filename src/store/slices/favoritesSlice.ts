import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface FavoritesState {
  dishIds: string[]
}

const initialState: FavoritesState = {
  dishIds: [],
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const dishId = action.payload
      const index = state.dishIds.indexOf(dishId)
      if (index !== -1) {
        state.dishIds.splice(index, 1)
      } else {
        state.dishIds.push(dishId)
      }
    },
    clearFavorites: (state) => {
      state.dishIds = []
    },
  },
})

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer