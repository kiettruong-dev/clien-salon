//node_modules
import { Carousel, Divider, Flex, Image, Rate, Typography } from "antd"
import { useNavigate } from "react-router-dom"

//components
import { CustomArrow } from "../../../../components/custom_arrow"
//actions
//selector
//function
//constants
import { formatMoney, formatSlug } from "../../../../utils"
import { ProductType } from "../../../../stores/home/type"
//styled

const { Text } = Typography
const HomeShopTopRate = (topRateProduct: { data: ProductType[] }) => {
    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------

    // -------------------------- FUNCTION ----------------------
    const handleClick = (productId: string, category: string) => {
        const slug = formatSlug(category)
        navigate(`/products/${slug}/${productId}`)
    }
    // -------------------------- EFFECT ------------------------

    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <>
            <Divider>
                <Text style={{ fontSize: '14px', color: '#E88D67', fontFamily: 'Roboto', fontWeight: '600', letterSpacing: '4px' }}>TOP RATE PRODUCT</Text>
            </Divider>
            <div className="w-full">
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
                                slidesToShow: 4,
                                slidesToScroll: 1,
                                infinite: true,

                            }
                        },
                        {
                            breakpoint: 768,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 1,
                                infinite: true,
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

                    {topRateProduct.data.map((e) =>
                        <div className="justify-center !flex items-center py-4">
                            <div onClick={() => handleClick(e._id, e.category.name)} className="w-[90%] cursor-pointer hover:shadow-3xl rounded-2xl transition-all duration-300 hover:scale-105">
                                <Flex vertical gap={8} className="w-full h-full p-3 rounded-2xl">
                                    <div className="w-full h-full">
                                        <Image preview={false} className="rounded-2xl" src={e.images[0]}></Image>
                                    </div>
                                    <Flex vertical>
                                        <Text style={{ fontSize: '20px', color: '#005C78' }} ellipsis>{e.name}</Text>
                                        <Flex align="center" justify="space-between">
                                            <Text style={{ fontSize: '16px', color: '#E88D67' }}>{formatMoney(e.price)}đ</Text>
                                            <Rate style={{ fontSize: '14px' }} defaultValue={e.totalRatings} disabled ></Rate>
                                        </Flex>
                                    </Flex>
                                </Flex>
                            </div>
                        </div>
                    )}
                </Carousel>
            </div>
        </>
    )
}

export default HomeShopTopRate