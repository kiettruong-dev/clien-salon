import { createSlice } from "@reduxjs/toolkit";
import { InitialState } from "./type";
import { get_all_category_product, get_all_category_service, get_barber_skill, get_category_filter_service, get_detail_product, get_detail_service, get_filter_product, get_top_barber, get_top_product } from "./actions";



const initialState: InitialState = {
    categoryService: [],
    categoryProduct: [],
    topBarber: [],
    barberSkill: [],
    topDiscountProduct: [],
    topRateProduct: [],
    isLoading: false,
    detailProduct: null,
    detailService: null,
    idCategory: "",
    listServiceByCategory: [],
    total: 0,
    priceMax: 0,
    priceMin: 0,
    listProduct: [],
    appointment: ""


}

export const homeSlice = createSlice({
    name: "home",
    initialState,
    reducers: {
        setIdCategory: (state, actions) => {
            state.idCategory = actions.payload
        },
        setAppointment: (state, actions) => {
            state.appointment = actions.payload
        }
    },
    extraReducers: (builder) => {
        builder.addCase(get_all_category_service.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_all_category_service.fulfilled, (state, actions) => {
            state.categoryService = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_all_category_service.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_top_barber.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_top_barber.fulfilled, (state, actions) => {
            state.topBarber = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_top_barber.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_all_category_product.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_all_category_product.fulfilled, (state, actions) => {
            state.categoryProduct = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_all_category_product.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_top_product.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_top_product.fulfilled, (state, actions) => {
            state.topDiscountProduct = actions.payload.discountProducts
            state.topRateProduct = actions.payload.topProducts
            state.isLoading = false
        })
        builder.addCase(get_top_product.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_detail_product.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_detail_product.fulfilled, (state, actions) => {
            state.detailProduct = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_detail_product.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_category_filter_service.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_category_filter_service.fulfilled, (state, actions) => {
            state.listServiceByCategory = actions.payload.data
            state.total = actions.payload.total
            state.isLoading = false
        })
        builder.addCase(get_category_filter_service.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_detail_service.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_detail_service.fulfilled, (state, actions) => {
            state.detailService = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_detail_service.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_filter_product.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_filter_product.fulfilled, (state, actions) => {
            state.listProduct = actions.payload.data
            state.total = actions.payload.total
            state.priceMin = actions.payload.rangePrice.min
            state.priceMax = actions.payload.rangePrice.max
            state.isLoading = false
        })
        builder.addCase(get_filter_product.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_barber_skill.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_barber_skill.fulfilled, (state, actions) => {
            state.barberSkill = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_barber_skill.rejected, (state) => {
            state.isLoading = false
        })
    },
})
const { actions } = homeSlice;

export const { setIdCategory, setAppointment } = actions;

export default homeSlice.reducer