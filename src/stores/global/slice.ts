import { createSlice } from '@reduxjs/toolkit';
import { InitialState } from './type';


const initialState: InitialState = {
    isCollapsed: true,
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
        setCollapsed: (state, action) => {
            state.isCollapsed = action.payload
        },
    },
    extraReducers: () => {

    },
});
const { actions } = globalSlice;
export const { setAccessToken, setCollapsed } = actions;

export default globalSlice.reducer
