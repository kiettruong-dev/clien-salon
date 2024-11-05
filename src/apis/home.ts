import axios from "axios"
import { API_URL } from "./APIs_URL"
import { RegisterType } from "./type"

const get_all_category_service = async () => {
    const { data } = await axios.get(API_URL.ALL_CATEGORY_SERVICE)
    return data
}
const get_all_category_product = async () => {
    const { data } = await axios.get(API_URL.ALL_CATEGORY_PRODUCT)
    return data
}
const get_top_barber = async () => {
    const { data } = await axios.get(API_URL.TOP_BARBER)
    return data
}
const get_top_product = async () => {
    const { data } = await axios.get(API_URL.TOP_PRODUCT)
    return data
}
const get_detail_product = async (productId: string) => {
    const { data } = await axios.get(`${API_URL.DETAIL_PRODUCT}/${productId}`)
    return data
}
const get_category_filter_service = async (categoryId: string, queryParams?: Record<string, any>) => {
    const { data } = await axios.get(`${API_URL.CATEGORY_FILTER_SERVICE}/${categoryId}`, { params: queryParams })
    return data
}
const get_filter_product = async (queryParams?: Record<string, any>) => {
    const { data } = await axios.get(`${API_URL.SHOP_PRODUCT}`, { params: queryParams })
    return data
}
const get_detail_service = async (serviceId: string) => {
    const { data } = await axios.get(`${API_URL.DETAIL_SERVICE}/${serviceId}`)
    return data
}

const register = async (dataUser: RegisterType) => {
    const { data } = await axios.post(API_URL.REGISTER, dataUser)
    return data
}
const send_otp = async (email: string, username: string) => {
    const { data } = await axios.post(API_URL.OTP, { email, username })
    return data
}
const login = async (username: string, password: string, service: string) => {
    const { data } = await axios.post(API_URL.LOGIN, { username, password, service }, { withCredentials: true, })
    return data
}
const login_google = async (accessGoogleToken: string) => {
    const { data } = await axios.post(API_URL.LOGIN_GOOGLE, { access: accessGoogleToken }, { withCredentials: true, })
    return data
}
const update_password = async (oldPassword: string, newPassword: string) => {
    const { data } = await axios.post(API_URL.UPDATE_PASSWORD, { oldPassword, newPassword }, { withCredentials: true, })
    return data
}
const update_profile = async (dataProfile: any) => {
    const { data } = await axios.post(API_URL.UPDATE_PROFILE, dataProfile)
    return data
}

const get_user = async () => {
    const { data } = await axios.get(API_URL.GET_USER)
    return data
}


const appointment_create = async (appointment: any) => {
    const { data } = await axios.post(API_URL.APPOINTMENT, appointment)
    return data
}


const get_barber_skill = async (typeService: string) => {
    const { data } = await axios.get(API_URL.BARBER_SKILL, { params: { typeService } })
    return data
}

const add_card_service = async (serviceId: string) => {
    const { data } = await axios.post(API_URL.ADD_CARD_SERVICE, { serviceId })
    return data

}
const add_card_product = async (productId: string, quantity: number) => {
    const { data } = await axios.post(API_URL.ADD_CARD_PRODUCT, { productId, quantity })
    return data
}

const add_rate_service = async (serviceId: string, rate: number) => {
    const { data } = await axios.put(API_URL.SERVICE_RATE, { serviceId, rate })
    return data
}
const add_rate_barber = async (barberId: string, rate: number) => {
    const { data } = await axios.put(API_URL.BARBER_RATE, { barberId, rate })
    return data
}

const get_card_service = async () => {
    const { data } = await axios.get(API_URL.ALL_CARD_SERVICE)
    return data
}
const get_card_product = async () => {
    const { data } = await axios.get(API_URL.ALL_CARD_PRODUCT)
    return data
}

const get_appointment_barber = async (queryParams?: Record<string, any>) => {
    const { data } = await axios.get(API_URL.APPOINTMENT_BARBER, { params: queryParams })
    return data
}

const delete_card_service = async (serviceId: string) => {
    const { data } = await axios.delete(`${API_URL.DELETE_CARD_SERVICE}/${serviceId}`)
    return data
}
const delete_card_product = async (productId: string) => {
    const { data } = await axios.delete(`${API_URL.DELETE_CARD_PRODUCT}/${productId}`)
    return data
}
const delete_all_card_service = async () => {
    const { data } = await axios.delete(API_URL.DELETE_ALL_CARD_SERVICE)
    return data
}

const delete_appointment = async (appointmentId: string) => {
    const { data } = await axios.delete(`${API_URL.APPOINTMENT_DELETE}/${appointmentId}`)
    return data
}

const get_all_appointment = async (queryParams?: Record<string, any>) => {
    const { data } = await axios.get(API_URL.ALL_APPOINTMENT_USER, { params: queryParams })
    return data
}

const get_detail_history_cut = async (historyId: string) => {
    const { data } = await axios.get(`${API_URL.DETAIL_HISTORY_CUT}/${historyId}`)
    return data
}

const get_all_history_cut = async (queryParams?: Record<string, any>) => {
    const { data } = await axios.get(API_URL.ALL_HISTORY_CUT, { params: queryParams })
    return data
}

const inc_quantity = async (productId: string) => {
    const { data } = await axios.patch(`${API_URL.INC_QUANTITY_CARD_PRODUCT}/${productId}`)
    return data
}
const dec_quantity = async (productId: string) => {
    const { data } = await axios.patch(`${API_URL.DEC_QUANTITY_CARD_PRODUCT}/${productId}`)
    return data
}

const get_city = async () => {
    const { data } = await axios.get(API_URL.CITY, { headers: { "token": "f508a04a-96c0-11ef-b6cf-de333d0c45c9" } })
    return data
}
const get_district = async (province_id: number) => {
    const { data } = await axios.post(API_URL.DISTRICT,
        { province_id },
        { headers: { "token": "f508a04a-96c0-11ef-b6cf-de333d0c45c9" } }
    )
    return data
}
const get_ward = async (district_id: number) => {
    const { data } = await axios.post(API_URL.WARD,
        { district_id },
        { headers: { "token": "f508a04a-96c0-11ef-b6cf-de333d0c45c9" } }
    )
    return data
}

const place_order = async (products: any, valueName: string, valuePhone: string, valueCity: string, valueDist: string, valueWard: string, valueAddress: string, totalPrice: number, shippingFee: number) => {
    const { data } = await axios.post(API_URL.PLACE_ORDER, { products, valueName, valuePhone, valueCity, valueDist, valueWard, valueAddress, totalPrice, shippingFee })
    return data
}

const get_place_order = async (orderId: string) => {
    const { data } = await axios.get(`${API_URL.PLACE_ORDER_DETAIL}/${orderId}`)
    return data
}
const get_detail_order = async (orderId: string) => {
    const { data } = await axios.get(`${API_URL.DETAIL_ORDER}/${orderId}`)
    return data
}
const get_all_order = async (queryParams?: Record<string, any>) => {
    const { data } = await axios.get(API_URL.ALL_ORDER, { params: queryParams })
    return data
}
const order_confirm = async (orderId: string) => {
    const { data } = await axios.put(API_URL.ORDER_CONFIRM, { orderId })
    return data
}

const get_all_hair_shape = async (queryParams?: Record<string, any>) => {
    const { data } = await axios.get(API_URL.ALL_HAIR_SHAPE, { params: queryParams })
    return data
}
const get_all_hair_color = async (queryParams?: Record<string, any>) => {
    const { data } = await axios.get(API_URL.ALL_HAIR_COLOR, { params: queryParams })
    return data
}


const logout = () => (axios.get(API_URL.LOGOUT, { withCredentials: true }))

export const clientApi = {
    get_all_category_product,
    get_top_barber,
    get_all_category_service,
    get_top_product,
    get_detail_product,
    get_category_filter_service,
    get_detail_service,
    get_filter_product,
    register,
    send_otp,
    login,
    login_google,
    get_user,
    logout,
    update_password,
    update_profile,
    appointment_create,
    get_barber_skill,
    add_card_service,
    get_card_service,
    delete_card_service,
    get_appointment_barber,
    delete_all_card_service,
    delete_appointment,
    get_all_appointment,
    get_all_history_cut,
    get_detail_history_cut,
    add_rate_service,
    add_rate_barber,
    add_card_product,
    get_card_product,
    delete_card_product,
    inc_quantity,
    dec_quantity,
    get_city,
    get_district,
    get_ward,
    place_order,
    get_detail_order,
    get_place_order,
    order_confirm,
    get_all_order,
    get_all_hair_shape,
    get_all_hair_color
}