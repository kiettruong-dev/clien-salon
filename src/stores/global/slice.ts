import { createSlice } from '@reduxjs/toolkit';
import { InitialState } from './type';


const initialState: InitialState = {
    isCollapsed: true,
    accessToken: "",
    isLight: true,
    dialogOTP: null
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
        setDialogOTP: (state, action) => {
            state.dialogOTP = action.payload
        }
    },
    extraReducers: () => {

    },
});
const { actions } = globalSlice;
export const { setAccessToken, setCollapsed, setDialogOTP } = actions;

export default globalSlice.reducer
