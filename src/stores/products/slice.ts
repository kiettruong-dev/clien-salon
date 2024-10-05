import { createSlice } from "@reduxjs/toolkit";
import { InitialState } from "./type";



const initialState: InitialState = {
    dialogProductReview: ""

}

export const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setDialogProductReview: (state, action) => {
            state.dialogProductReview = action.payload
        },

    },
    // // eslint-disable-next-line @typescript-eslint/no-unused-vars
    // extraReducers: (builder) => {

    // },
})
const { actions } = productSlice;
export const {
    setDialogProductReview,

} = actions;

export default productSlice.reducer