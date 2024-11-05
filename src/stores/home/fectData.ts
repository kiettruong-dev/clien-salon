import { clientApi } from "../../apis/home"
import { AppointmentType, BarberType, CardProductType, CardServiceType, CategoryType, DetailOrderType, HairColorItem, HairStyleItem, HistoryCutType, OrderType, PriceRange, ProductTop, ProductType, ServiceType } from "./type"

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

export const getAppointmentBarber = async (queryParams?: Record<string, any>): Promise<AppointmentType[]> => {
    try {
        const res = await clientApi.get_appointment_barber(queryParams)
        return res
    } catch (error) {
        console.log(error)
        return []
    }
}

export const getAppointmentUser = async (queryParams?: Record<string, any>): Promise<{ data: AppointmentType[], total: number }> => {
    try {
        const res = await clientApi.get_all_appointment(queryParams)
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

export const getAllHistoryCut = async (queryParams?: Record<string, any>): Promise<{ data: HistoryCutType[], total: number }> => {
    try {
        const res = await clientApi.get_all_history_cut(queryParams)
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
export const getDetailHistoryCut = async (historyId: string): Promise<HistoryCutType | null> => {
    try {
        const res = await clientApi.get_detail_history_cut(historyId)
        return res
    } catch (error) {
        console.log(error)
        return null
    }
}

export const getCardService = async (): Promise<CardServiceType> => {
    try {
        const res = await clientApi.get_card_service()
        return {
            totalItem: res.totalItem,
            services: res.services,
            totalDuration: res.totalDuration,
            totalPrice: res.totalPrice
        }
    } catch (error) {
        console.log(error)
        return {
            totalItem: 0,
            services: [],
            totalDuration: 0,
            totalPrice: 0
        }
    }
}
export const getCardProduct = async (): Promise<CardProductType> => {
    try {
        const res = await clientApi.get_card_product()
        return {
            totalItem: res.totalItem,
            products: res.products,
            totalPrice: res.totalPrice,
            calculatorPrice: res.calculatorPrice,
            feeShip: res.feeShip,
        }
    } catch (error) {
        console.log(error)
        return {
            totalItem: 0,
            products: [{
                product: null,
                quantity: 0
            }],
            totalPrice: 0,
            calculatorPrice: 0,
            feeShip: 0
        }
    }
}

export const getPlaceOrder = async (orderId: string): Promise<OrderType | null> => {
    try {
        const res = await clientApi.get_place_order(orderId)
        if (!res || res.status >= 400) {
            throw new Error(res.message || "Failed to fetch order details");
        }
        return res
    } catch (error) {
        console.log(error)
        throw error
    }
}
export const getAllOrder = async (queryParams?: Record<string, any>): Promise<{ data: OrderType[], total: number }> => {
    try {
        const res = await clientApi.get_all_order(queryParams)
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
export const getDetailOrder = async (orderId: string): Promise<DetailOrderType | null> => {
    try {
        const res = await clientApi.get_detail_order(orderId)
        return {
            data: res.data,
            message: res.message
        }
    } catch (error) {
        console.log(error)
        return {
            data: null,
            message: ""
        }
    }
}

export const getAllHairShape = async (queryParams?: Record<string, any>): Promise<{ data: HairStyleItem[], total: number }> => {
    try {
        const res = await clientApi.get_all_hair_shape(queryParams)
        return {
            data: res.data,
            total: res.total
        }
    } catch (error) {
        console.log('error: ', error);
        return {
            data: [],
            total: 0
        }
    }
}
export const getAllHairColor = async (queryParams?: Record<string, any>): Promise<{ data: HairColorItem[], total: number }> => {
    try {
        const res = await clientApi.get_all_hair_color(queryParams)
        return {
            data: res.data,
            total: res.total
        }
    } catch (error) {
        console.log('error: ', error);
        return {
            data: [],
            total: 0
        }
    }
}

// export const getListHairStyle = async (skip: number, limit: number, code?: number): Promise<{ items: HairStyleItem[], total: number }> => {
//     try {
//         const res = await clientApi.get_all_hair_shape({
//             skip: skip,
//             limit: limit,
//             code: code
//         })
//         const resultItems = res.data
//             ?? []
//         const resultTotal = res?.total ?? 0
//         return {
//             items: resultItems,
//             total: resultTotal
//         }
//     } catch (error) {
//         console.log(error)
//         return {
//             items: [],
//             total: 0
//         }
//     }
// }
// export const getListHairColor = async (skip: number, limit: number): Promise<{ items: HairColorItem[], total: number }> => {
//     try {
//         const res = await clientApi.get_all_hair_color({
//             skip: skip,
//             limit: limit,
//         })
//         const resultItems = res.data
//             ?? []
//         const resultTotal = res?.total ?? 0
//         return {
//             items: resultItems,
//             total: resultTotal
//         }
//     } catch (error) {
//         console.log(error)
//         return {
//             items: [],
//             total: 0
//         }
//     }
// }