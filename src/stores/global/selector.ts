import { useSelector } from "react-redux"
import { AppState } from "../index"

export const useGlobalSelector = () => {
    const data = useSelector((state: AppState) => state.global)
    return data
}