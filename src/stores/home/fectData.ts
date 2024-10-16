import { clientApi } from "../../apis/home"
import { BarberType, CategoryType, PriceRange, ProductTop, ProductType, ServiceType } from "./type"

export const getAllCategoryService = async (): Promise<CategoryType[]> => {
    try {
        const res = await clientApi.get_all_category_service()
        return res
    } catch (error) {
        console.log(error)
        return []
    }
}
export const getAllCategoryProduct = async (): Promise<CategoryType[]> => {
    try {
        const res = await clientApi.get_all_category_product()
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
export const getCategoryFilterService = async (productId: string, queryParams?: Record<string, any>): Promise<{ data: ServiceType[], total: number }> => {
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
export const getFilterProduct = async (queryParams?: Record<string, any>): Promise<{ data: ProductType[], total: number, rangePrice: PriceRange }> => {
    try {
        const res = await clientApi.get_filter_product(queryParams)
        return {
            data: res.data,
            total: res.total,
            rangePrice: {
                max: res.priceRange.max,
                min: res.priceRange.min
            }
        }
    } catch (error) {
        console.log(error)
        return {
            data: [],
            total: 0,
            rangePrice: {
                max: 0,
                min: 0
            }
        }
    }
}
export const getDetailService = async (serviceId: string): Promise<ServiceType | null> => {
    try {
        const res = await clientApi.get_detail_service(serviceId)
        return res
    } catch (error) {
        console.log(error)
        return null
    }
}
export const getBarberSkill = async (typeService: string): Promise<BarberType[]> => {
    try {
        const res = await clientApi.get_barber_skill(typeService)
        return res
    } catch (error) {
        console.log(error)
        return []
    }
}