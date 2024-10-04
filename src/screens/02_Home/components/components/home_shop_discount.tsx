import { Badge, Carousel, Divider, Flex, Image, Rate, Typography } from "antd"
import { CustomArrow } from "../../../../components/custom_arrow"
import { ProductData } from "../../data"
import { formatMoney } from "../../../../utils"


const { Text } = Typography
const HomeShopDiscount = () => {
    return (
        <div>
            <Divider >
                <Text style={{ fontSize: '14px', color: '#E88D67', fontFamily: 'Roboto', fontWeight: '600', letterSpacing: '4px' }}>DISCOUNT PRODUCT</Text>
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
                    {ProductData.map((e) =>
                        <div className="justify-center !flex items-center py-4">
                            <div className="w-[90%]">
                                <Flex vertical gap={8} className="w-full h-fit p-3 rounded-2xl">
                                    <Badge.Ribbon text="25%" color="#E88D67">
                                        <div className="w-full h-full">
                                            <Image className="rounded-2xl" src={e.images[0]}></Image>
                                        </div>
                                    </Badge.Ribbon>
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
        </div>
    )
}

export default HomeShopDiscount