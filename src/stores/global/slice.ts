import { createSlice } from '@reduxjs/toolkit';
import { InitialState } from './type';
import { get_user } from './actions';


const initialState: InitialState = {
    isCollapsed: true,
    accessToken: "",
    isLight: true,
    dialogOTP: null,
    userInfo: null,
    dialogUpdatePass: null,
    managerAccKey: 1
}
export const globalSlice = createSlice({
    name: "global",
    initialState,
    reducers: {
        setAccessToken: (state, action) => {
            state.accessToken = action.payload
        },
        setDialogUpdatePass: (state, action) => {
            state.dialogUpdatePass = action.payload
        },
        setCollapsed: (state, action) => {
            state.isCollapsed = action.payload
        },
        setDialogOTP: (state, action) => {
            state.dialogOTP = action.payload
        },
        setManagerAccKey: (state, action) => {
            state.managerAccKey = action.payload
        }
    },
    extraReducers: (builder) => {

        builder.addCase(get_user.fulfilled, (state, actions) => {
            state.userInfo = actions.payload
        })

        // builder.addCase(get_user.rejected, (state, _) => {
        //     state.userInfo = null
        //     state.accessToken = ""
        // })

    },
});
const { actions } = globalSlice;
export const { setAccessToken, setCollapsed, setDialogOTP, setDialogUpdatePass, setManagerAccKey } = actions;

export default globalSlice.reducer
