import { configureStore } from '@reduxjs/toolkit'
import appReducer from './slices/AppSlice'
import prodactsReducer from './slices/ProductsSlice'
import basketReducer from './slices/BasketSlice'
export const store = configureStore({
    reducer: {
        app: appReducer,
        products: prodactsReducer,
        basket: basketReducer,
    },
})