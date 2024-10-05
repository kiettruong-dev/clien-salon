import { useSelector } from "react-redux"
import { AppState } from "../index"

export const useProductSelector = () => {
    const data = useSelector((state: AppState) => state.products)
    return data
}