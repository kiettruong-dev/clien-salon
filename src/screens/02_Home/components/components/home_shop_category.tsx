//node_modules
import { Carousel, Flex, Image } from "antd"
//components
import { CustomArrow } from "../../../../components/custom_arrow"
//actions
//selector
//function
//constants
//styled
import { CsText } from "../../styled"
import { useAppDispatch } from "../../../../stores"
import { useHomeSelector } from "../../../../stores/home/selector"
import { useEffect } from "react"
import { get_all_category_product } from "../../../../stores/home/actions"

const HomeShopCategory = () => {


    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const { categoryProduct } = useHomeSelector()
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(get_all_category_product())
    }, [dispatch])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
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
            {categoryProduct.map((e) =>
                <div className="justify-center !flex items-center gap-3 py-4">
                    <Flex className="shadow-3xl p-3 rounded-md w-[90%]" gap={10} align="center">
                        <Image preview={false} width={30} height={30} src={e.images}></Image>
                        <CsText size="20px">{e.name}</CsText>
                    </Flex>
                </div>
            )}
        </Carousel>
    )
}

export default HomeShopCategory