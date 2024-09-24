/* eslint-disable react-hooks/rules-of-hooks */
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { useGlobalSelector } from '../stores/global/selector';
import { useAppDispatch } from '../stores';
import { setAccessToken } from '../stores/global/slice';

// Add a request interceptor
export default function configAxios() {
    axios.defaults.baseURL = import.meta.env.VITE_API_URL

    // axios.defaults.headers["content-type"] = "application/json";
    // axios.defaults.timeout = 30000;
    const dispatch = useAppDispatch()
    const { accessToken } = useGlobalSelector()
    axios.interceptors.request.use(
        async (config) => {

            if (accessToken) {
                const decodedToken: any = jwtDecode(accessToken);
                const currentDate = new Date();
                if (decodedToken.exp * 1000 < currentDate.getTime()) {
                    localStorage.removeItem("accessToken")
                    dispatch(setAccessToken(""))
                } else {
                     
                    config.headers.Authorization = `Bearer ${accessToken}`
                }
            }
            return config
        },
        (error) => {
            Promise.reject(error)
        },
    )

    axios.interceptors.response.use(
        (response) => {
            return response
        },
         
        async function (error) {
            if (!navigator.onLine) {
                return Promise.reject(error)
            }
            const originalRequest = error.config
            if (
                error &&
                error.response &&
                error?.response?.status === 401 &&
                !originalRequest._retry
            ) {
                originalRequest._retry = true
            }
            return Promise.reject(error)
        },
    )
}

