//node_modules
import { Carousel, Flex, Image } from "antd"
//components
import HomeShopTopRate from "./components/home_shop_top_rate"
import HomeShopDiscount from "./components/home_shop_discount"
import TitleHome from "../../../components/title_home"
import { CustomArrow } from "../../../components/custom_arrow"
import { CategoryProductData } from "../../05_Shop_Product/data"
import { CsText } from "../../04_Service_Detail/styled"
//actions
//selector
//function
//constants
//styled


const HomeShop = () => {

    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <div>
            <TitleHome title="OUR ONLINE STORE" subTitle="Barbershop products" />
            <div className="flex justify-center items-center w-full mb-4">
                <Image className="rounded-md w-full" width={'100%'} preview={false} src="https://storage.30shine.com/banner/2024/240422_home_banner_shop_pc.jpg"></Image>
            </div>
            <Carousel
                autoplay
                infinite={true}
                autoplaySpeed={5000}
                arrows={true}
                dots={false}
                slidesToShow={4}
                slidesToScroll={1}
                prevArrow={<CustomArrow type="pre" />}
                nextArrow={<CustomArrow type="next" />}
                responsive={[
                    {
                        breakpoint: 1024,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 3,
                            infinite: true,
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1,

                        }
                    },
                    {
                        breakpoint: 480,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1
                        }
                    }
                ]}
            >
                {CategoryProductData.map((e) =>
                    <div className="justify-center !flex items-center gap-3 py-4">
                        <Flex className="shadow-3xl p-3 rounded-md w-[90%]" gap={10} align="center">
                            <Image preview={false} width={30} height={30} src={e.image}></Image>
                            <CsText size="20px">{e.name}</CsText>
                        </Flex>
                    </div>
                )}
            </Carousel>
            <HomeShopTopRate />
            <HomeShopDiscount />
        </div>
    )
}

export default HomeShop