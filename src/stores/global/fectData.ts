import { clientApi } from "../../apis/home"
import { UserRecordType } from "./type"

export const getUser = async (): Promise<UserRecordType | null> => {
    try {
        const res = await clientApi.get_user()
        return res
    } catch (error) {
        console.log(error)
        return null
    }
}