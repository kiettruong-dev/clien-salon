/* eslint-disable react-hooks/rules-of-hooks */
import axios from 'axios';
import { useGlobalSelector } from '../stores/global/selector';

// Add a request interceptor
export default function configAxios() {
    const { accessToken } = useGlobalSelector()
    axios.defaults.baseURL = import.meta.env.VITE_API_URL
    axios.defaults.headers["Authorization"] = `Bearer ${accessToken}`;
    // axios.defaults.headers["content-type"] = "application/json";
}




