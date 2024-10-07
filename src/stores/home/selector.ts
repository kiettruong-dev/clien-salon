import { useSelector } from "react-redux"
import { AppState } from "../index"

export const useHomeSelector = () => {
    const data = useSelector((state: AppState) => state.home)
    return data
}