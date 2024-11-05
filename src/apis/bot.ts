import axios from "axios";
import { API_URL } from "./APIs_URL";


const upload_image_bot = async (data: any) => (
    (await (axios.post(API_URL.UPLOAD_IMAGE_BOT, data, { withCredentials: true }))).data
)

const hair_fast_gan = async (data: any) => (
    (await (axios.post(API_URL.HAIR_FAST_GAN, data, { withCredentials: true }))).data
)
export const botApi = {
    upload_image_bot,
    hair_fast_gan
}