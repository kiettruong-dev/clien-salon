//node_modules
import { Image } from "antd"
//components
import HomeShopTopRate from "./components/home_shop_top_rate"
import HomeShopDiscount from "./components/home_shop_discount"
import TitleHome from "../../../components/title_home"
import HomeShopCategory from "./components/home_shop_category"
import { useHomeSelector } from "../../../stores/home/selector"
import { useAppDispatch } from "../../../stores"
import { get_top_product } from "../../../stores/home/actions"
import { useEffect } from "react"

//actions
//selector
//function
//constants
//styled


const HomeShop = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()

    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const {topDiscountProduct, topRateProduct} = useHomeSelector()
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    useEffect(()=>{
        dispatch(get_top_product())
    },[dispatch])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <div>
            <TitleHome title="OUR ONLINE STORE" subTitle="Barbershop products" />
            <div className="flex justify-center items-center w-full mb-4">
                <Image className="rounded-md w-full" width={'100%'} preview={false} src="https://storage.30shine.com/banner/2024/240422_home_banner_shop_pc.jpg"></Image>
            </div>
            <HomeShopCategory />
            <HomeShopTopRate data={topRateProduct} />
            <HomeShopDiscount data={topDiscountProduct}/>
        </div>
    )
}

export default HomeShop