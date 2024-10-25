//node_modules
import { Carousel, Flex, Image, Rate } from "antd"
//components
import { CustomArrow } from "../../../components/custom_arrow"
import TitleHome from "../../../components/title_home"
import { useAppDispatch } from "../../../stores"
import { useHomeSelector } from "../../../stores/home/selector"
import { useEffect } from "react"
import { get_top_barber } from "../../../stores/home/actions"
//actions
//selector
//function
//constants
//styled


const HomeBarber = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const { topBarber } = useHomeSelector()
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(get_top_barber())
    }, [dispatch])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <>
            <TitleHome title="OUR BARBERS" subTitle="Our professionals" />
            <div className=" w-full">
                {topBarber.length > 3 ? <Carousel
                    autoplay
                    infinite={true}
                    autoplaySpeed={5000}
                    arrows={true}
                    dots={false}
                    slidesToShow={3}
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
                                slidesToShow: 2,
                                slidesToScroll: 2,
                                initialSlide: 2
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
                    {topBarber.map((e) =>
                        <div className="justify-center !flex items-center py-4">
                            <div className="shadow-3xl w-fit rounded-lg px-4 py-2 ">
                                <div className="w-60 h-60 ">
                                    <Image className="rounded-md" preview={false} src={e.avatar} />
                                </div>
                                <div className="">
                                    <div className="text-[24px] text-[#005C78]">{e.username}</div>
                                    <Rate allowHalf disabled defaultValue={e.ratings} style={{ color: '#E88D67', fontSize: '16px' }}></Rate>
                                </div>
                            </div>
                        </div>
                    )}
                </Carousel> :
                    <Flex gap={50}>
                        {topBarber.map((e) =>
                            <div className="justify-center !flex items-center py-4">
                                <div className="shadow-3xl w-fit rounded-lg px-4 py-2 ">
                                    <div className="w-60 h-60 ">
                                        <Image className="rounded-md" preview={false} src={e.avatar} />
                                    </div>
                                    <div className="">
                                        <div className="text-[24px] text-[#005C78]">{e.username}</div>
                                        <Rate allowHalf disabled defaultValue={e.ratings} style={{ color: '#E88D67', fontSize: '16px' }}></Rate>
                                    </div>
                                </div>
                            </div>
                        )}
                    </Flex>
                }

            </div>
        </>
    )
}

export default HomeBarber