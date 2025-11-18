import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    appName: 'E-COMMERCE',
    appVersion: '1.0.0',
    loading: false,
}
export const AppSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {},
    extraReducers: (builder) => { }
})
export const { } = AppSlice.actions
export default AppSlice.reducer