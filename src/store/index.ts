import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import authSlice from './slices/authSlice'
import cartSlice from './slices/cartSlice'
import favoritesSlice from './slices/favoritesSlice'

const persistConfig = {
  key: 'bella-vista-root',
  storage,
  whitelist: ['cart', 'favorites', 'auth'],
}

const rootReducer = combineReducers({
  auth: authSlice,
  cart: cartSlice,
  favorites: favoritesSlice,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch