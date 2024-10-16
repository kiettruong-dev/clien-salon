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


const appointment_create = async (dataProfile: any) => {
    const { data } = await axios.post(API_URL.APPOINTMENT, dataProfile)
    return data
}

const get_barber_skill = async (typeService: string) => {
    const { data } = await axios.get(API_URL.BARBER_SKILL, { params: { typeService } })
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
    get_barber_skill
}