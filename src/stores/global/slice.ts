import { createSlice } from '@reduxjs/toolkit';
import { InitialState } from './type';


const initialState: InitialState = {
    isCollapsed: false,
    accessToken: "",
    isLight: true,
}
export const globalSlice = createSlice({
    name: "global",
    initialState,
    reducers: {
        setAccessToken: (state, action) => {
            state.accessToken = action.payload
        },
    },
    extraReducers: () => {
       
    },
});
const { actions } = globalSlice;
export const {  setAccessToken } = actions;

export default globalSlice.reducer
