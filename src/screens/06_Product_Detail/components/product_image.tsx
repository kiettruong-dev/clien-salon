//node_modules
import { useEffect, useState } from "react"
import { Carousel, Col, Image, Space } from "antd"
//components
import { CustomArrow } from "../../../components/custom_arrow"
//actions
//selector
//function
//constants
import { useHomeSelector } from "../../../stores/home/selector"
//styled


const ProductImage = () => {

    // -------------------------- VAR ---------------------------
    const {detailProduct} = useHomeSelector() 

    const data = detailProduct
    // -------------------------- STATE -------------------------
    const [imgThumbnail, setImgThumbnail] = useState<string>("")
    // -------------------------- REDUX -------------------------

    // -------------------------- FUNCTION ----------------------
    const handleImgThumbnail = (img: string) => {
        setImgThumbnail(img)
    }
    // -------------------------- EFFECT ------------------------
    useEffect(()=>{
        setImgThumbnail(detailProduct?.images[0] as string)
    },[detailProduct])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------

    return (
        <Col span={9}>
            <Image className="rounded-md" width={"100%"} height={350} src={imgThumbnail}></Image>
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
                {data?.images.map((e) =>
                    <div className="justify-center !flex items-center pt-3 w-full">
                        <Space className="hover:scale-105 transition-all duration-300 cursor-pointer" >
                            <Image className="rounded-md" preview={false} width={65} height={65} src={e} onClick={() => handleImgThumbnail(e)}></Image>
                        </Space>
                    </div>
                )}
            </Carousel>
        </Col>
    )
}

export default ProductImage