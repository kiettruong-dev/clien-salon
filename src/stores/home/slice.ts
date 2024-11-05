import { createSlice } from "@reduxjs/toolkit";
import { InitialState } from "./type";
import { get_all_category_product, get_all_category_service, get_all_history_cut, get_all_order, get_appointment_barber, get_appointment_user, get_barber_skill, get_card_product, get_card_service, get_category_filter_service, get_detail_history_cut, get_place_order, get_detail_product, get_detail_service, get_filter_product, get_top_barber, get_top_product, get_detail_order, get_all_hair_shape, get_all_hair_color } from "./actions";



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
    appointment: "",
    cardService: null,
    appointmentBarber: [],
    appointmentUser: [],
    skip: 0,
    limit: 10,
    historyCut: [],
    dialogDetailHistoryCut: '',
    detailHistoryCut: null,
    cardProduct: null,
    detailPlaceOrder: null,
    listOrder: [],
    dialogOrder: '',
    isFailed: '',
    dialogOrderFailed: '',
    dialogDetailOrder: '',
    detailOrder: null,
    listHairColor: [],
    listHairShape: [],
    totalListHairShape: 0,
    totalListHairColor: 0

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
        },
        setPagination: (state, action) => {
            state.skip = action.payload
            state.limit = action.payload
        },
        setDialogDetailHistoryCut: (state, action) => {
            state.dialogDetailHistoryCut = action.payload
        },
        setDialogDetailOrder: (state, action) => {
            state.dialogDetailOrder = action.payload
        },
        setDialogOrder: (state, action) => {
            state.dialogOrder = action.payload
        },
        setDialogOrderFailed: (state, action) => {
            state.dialogOrderFailed = action.payload
        },
        setIsFailed: (state) => {
            state.isFailed = ""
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
        builder.addCase(get_card_service.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_card_service.fulfilled, (state, actions) => {
            state.cardService = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_card_service.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_card_product.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_card_product.fulfilled, (state, actions) => {
            state.cardProduct = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_card_product.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_appointment_barber.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_appointment_barber.fulfilled, (state, actions) => {
            state.appointmentBarber = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_appointment_barber.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_appointment_user.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_appointment_user.fulfilled, (state, actions) => {
            state.appointmentUser = actions.payload.data
            state.total = actions.payload.total
            state.isLoading = false
        })
        builder.addCase(get_appointment_user.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_all_history_cut.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_all_history_cut.fulfilled, (state, actions) => {
            state.historyCut = actions.payload.data
            state.total = actions.payload.total
            state.isLoading = false
        })
        builder.addCase(get_all_history_cut.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_detail_history_cut.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_detail_history_cut.fulfilled, (state, actions) => {
            state.detailHistoryCut = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_detail_history_cut.rejected, (state) => {
            state.isLoading = false
        })
        builder.addCase(get_place_order.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_place_order.fulfilled, (state, actions) => {
            state.detailPlaceOrder = actions.payload
            state.isLoading = false
        })
        builder.addCase(get_place_order.rejected, (state, actions) => {
            state.isLoading = false
            state.isFailed = actions.payload as unknown as string
        })
        builder.addCase(get_all_order.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_all_order.fulfilled, (state, actions) => {
            const data = actions.payload
            state.listOrder = data.data
            state.total = data.total
            state.isLoading = false
        })
        builder.addCase(get_all_order.rejected, (state) => {
            state.isLoading = false

        })
        builder.addCase(get_detail_order.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_detail_order.fulfilled, (state, actions) => {
            const data = actions.payload
            state.detailOrder = data
            state.isLoading = false
        })
        builder.addCase(get_detail_order.rejected, (state) => {
            state.isLoading = false

        })
        builder.addCase(get_all_hair_shape.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_all_hair_shape.fulfilled, (state, actions) => {
            const data = actions.payload
            state.listHairShape = data.data
            state.totalListHairShape = data.total
            state.isLoading = false
        })
        builder.addCase(get_all_hair_shape.rejected, (state) => {
            state.isLoading = false

        })
        builder.addCase(get_all_hair_color.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(get_all_hair_color.fulfilled, (state, actions) => {
            const data = actions.payload
            state.listHairColor = data.data
            state.totalListHairColor = data.total
            state.isLoading = false
        })
        builder.addCase(get_all_hair_color.rejected, (state) => {
            state.isLoading = false

        })
    },
})
const { actions } = homeSlice;

export const { setIdCategory, setAppointment, setPagination, setDialogDetailHistoryCut, setDialogOrder, setDialogOrderFailed, setIsFailed, setDialogDetailOrder } = actions;

export default homeSlice.reducer