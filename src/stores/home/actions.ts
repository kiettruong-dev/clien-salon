import { createAsyncThunk } from "@reduxjs/toolkit";
import { AppointmentType, BarberType, CardProductType, CardServiceType, CategoryType, DetailOrderType, HairColorItem, HairStyleItem, HistoryCutType, OrderType, PriceRange, ProductTop, ProductType, ServiceType } from "./type";
import { getAllCategoryProduct, getAllCategoryService, getAllHairColor, getAllHairShape, getAllHistoryCut, getAllOrder, getAppointmentBarber, getAppointmentUser, getBarberSkill, getCardProduct, getCardService, getCategoryFilterService, getDetailHistoryCut, getDetailOrder, getDetailProduct, getDetailService, getFilterProduct, getPlaceOrder, getTopBarber, getTopProduct } from "./fectData";
import { AxiosError } from "axios";


interface FetchProductParams {
    categoryId: string;
    queryParams?: Record<string, any>;
}
export const get_all_category_service = createAsyncThunk<CategoryType[]>(
    "home/get_all_category_service",
    async () => {
        const data = await getAllCategoryService()
        return data
    }
);
export const get_all_category_product = createAsyncThunk<CategoryType[]>(
    "home/get_all_category_product",
    async () => {
        const data = await getAllCategoryProduct()
        return data
    }
);
export const get_top_barber = createAsyncThunk<BarberType[]>(
    "home/get_top_barber",
    async () => {
        const data = await getTopBarber()
        return data
    }
);
export const get_top_product = createAsyncThunk<ProductTop>(
    "home/get_top_product",
    async () => {
        const data = await getTopProduct()
        return data
    }
);
export const get_detail_product = createAsyncThunk<ProductType | null, { productId: string }>(
    "home/get_detail_product",
    async ({ productId }) => {
        const data = await getDetailProduct(productId)
        return data
    }
);
export const get_detail_service = createAsyncThunk<ServiceType | null, { serviceId: string }>(
    "home/get_detail_service",
    async ({ serviceId }) => {
        const data = await getDetailService(serviceId)
        return data
    }
);
export const get_category_filter_service = createAsyncThunk<{ data: ServiceType[], total: number }, FetchProductParams>(
    "home/get_category_filter_service",
    async ({ categoryId, queryParams }) => {
        const data = await getCategoryFilterService(categoryId, queryParams)
        return data
    }
);
export const get_filter_product = createAsyncThunk<{ data: ProductType[], total: number, rangePrice: PriceRange }, { queryParams?: Record<string, any> }>(
    "home/get_filter_product",
    async ({ queryParams }) => {
        const data = await getFilterProduct(queryParams)
        return data
    }
);

export const get_barber_skill = createAsyncThunk<BarberType[], { typeService: string }>(
    "home/get_barber_skill",
    async ({ typeService }) => {
        console.log('typeService: ', typeService);
        const data = await getBarberSkill(typeService)
        return data
    }
);

export const get_card_service = createAsyncThunk<CardServiceType>(
    "home/get_card_service",
    async () => {
        const data = await getCardService()
        return data
    }
);
export const get_card_product = createAsyncThunk<CardProductType>(
    "home/get_card_product",
    async () => {
        const data = await getCardProduct()
        return data
    }
);

export const get_appointment_barber = createAsyncThunk<AppointmentType[], { queryParams?: Record<string, any> }>(
    "home/get_appointment_barber",
    async ({ queryParams }) => {
        const data = await getAppointmentBarber(queryParams)
        return data
    }
);
export const get_appointment_user = createAsyncThunk<{ data: AppointmentType[], total: number }, { queryParams?: Record<string, any> }>(
    "home/get_appointment_user",
    async ({ queryParams }) => {
        const data = await getAppointmentUser(queryParams)
        return data
    }
);
export const get_all_history_cut = createAsyncThunk<{ data: HistoryCutType[], total: number }, { queryParams?: Record<string, any> }>(
    "home/get_all_history_cut",
    async ({ queryParams }) => {
        const data = await getAllHistoryCut(queryParams)
        return data
    }
);
export const get_detail_history_cut = createAsyncThunk<HistoryCutType | null, { historyId: string }>(
    "home/get_detail_history_cut",
    async ({ historyId }) => {
        const data = await getDetailHistoryCut(historyId)
        return data
    }
);
export const get_place_order = createAsyncThunk<OrderType | null, { orderId: string }>(
    "home/get_place_order",
    async ({ orderId }, { rejectWithValue }) => {
        try {
            const data = await getPlaceOrder(orderId)
            return data
        } catch (error) {
            console.log('error: ', error);
            if (error instanceof AxiosError && error.response) {
                return rejectWithValue(error.response.data.message);
            }
            return rejectWithValue("An unknown error occurred");
        }

    }
);
export const get_all_order = createAsyncThunk<{ data: OrderType[], total: number }, { queryParams?: Record<string, any> }>(
    "home/get_all_order",
    async ({ queryParams }) => {
        const data = await getAllOrder(queryParams)
        return data
    }
);
export const get_detail_order = createAsyncThunk<DetailOrderType | null, { orderId: string }>(
    "home/get_detail_order",
    async ({ orderId }) => {
        const data = await getDetailOrder(orderId)
        return data
    }
);
export const get_all_hair_shape = createAsyncThunk<{ data: HairStyleItem[], total: number }, { queryParams?: Record<string, any> }>(
    "home/get_all_hair_shape",
    async ({ queryParams }) => {
        const data = await getAllHairShape(queryParams)
        return data
    }
);
export const get_all_hair_color = createAsyncThunk<{ data: HairColorItem[], total: number }, { queryParams?: Record<string, any> }>(
    "home/get_all_hair_color",
    async ({ queryParams }) => {
        const data = await getAllHairColor(queryParams)
        return data
    }
);
// export const get_allHairStyle = createAsyncThunk<{ items: HairStyleItem[], total: number }, FetchListQuery>(
//     "admin/get_allHairStyle",
//     async (query) => {
//         const data = await getListHairStyle(query.skip, query.limit, query.code)
//         return data
//     }
// );

// export const get_allHairColor = createAsyncThunk<{ items: HairColorItem[], total: number }, FetchListQuery>(
//     "admin/get_allHairColor",
//     async (query) => {
//         const data = await getListHairColor(query.skip, query.limit)
//         return data
//     }
// );