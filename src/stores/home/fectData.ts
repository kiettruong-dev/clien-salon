import { clientApi } from "../../apis/home"
import { BarberType, CategoryType, ProductTop, ProductType, ServiceType } from "./type"

export const getAllCategoryService = async (): Promise<CategoryType[]> => {
    try {
        const res = await clientApi.get_all_service()
        return res
    } catch (error) {
        console.log(error)
        return []
    }
}
export const getAllCategoryProduct = async (): Promise<CategoryType[]> => {
    try {
        const res = await clientApi.get_all_product()
        return res
    } catch (error) {
        console.log(error)
        return []
    }
}
export const getTopProduct = async (): Promise<ProductTop> => {
    try {
        const res = await clientApi.get_top_product()
        return {
            discountProducts: res.discountProducts,
            topProducts: res.topProducts
        }
    } catch (error) {
        console.log(error)
        return {
            discountProducts: [],
            topProducts: []
        }
    }
}
export const getTopBarber = async (): Promise<BarberType[]> => {
    try {
        const res = await clientApi.get_top_barber()
        return res
    } catch (error) {
        console.log(error)
        return []
    }
}
export const getDetailProduct = async (productId: string): Promise<ProductType | null> => {
    try {
        const res = await clientApi.get_detail_product(productId)
        return res
    } catch (error) {
        console.log(error)
        return null
    }
}
export const getCategoryFilterService = async (productId: string, queryParams?: Record<string, any>): Promise<{data: ServiceType[], total: number}> => {
    try {
        const res = await clientApi.get_category_filter_service(productId, queryParams)
        return {
            data: res.data,
            total: res.total
        }
    } catch (error) {
        console.log(error)
        return {
            data: [],
            total: 0
        }
    }
}