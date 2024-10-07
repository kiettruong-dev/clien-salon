import { createAsyncThunk } from "@reduxjs/toolkit";
import { BarberType, CategoryType, ProductTop, ProductType, ServiceType } from "./type";
import { getAllCategoryProduct, getAllCategoryService, getCategoryFilterService, getDetailProduct, getTopBarber, getTopProduct } from "./fectData";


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
export const get_detail_product = createAsyncThunk<ProductType | null, {productId: string}>(
    "home/get_detail_product",
    async ({productId}) => {
        const data = await getDetailProduct(productId)
        return data
    }
);
export const get_category_filter_service = createAsyncThunk<{data: ServiceType[], total: number}, FetchProductParams>(
    "home/get_category_filter_service",
    async ({categoryId, queryParams}) => {
        const data = await getCategoryFilterService(categoryId, queryParams)
        return data
    }
);