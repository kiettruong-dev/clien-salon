//node_modules
import { Carousel, Image, Rate } from "antd"
//components
import { CustomArrow } from "../../../components/custom_arrow"
import { BarberData } from "../data"
import TitleHome from "../../../components/title_home"
//actions
//selector
//function
//constants
//styled


const HomeBarber = () => {

    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <>
            <TitleHome title="OUR BARBERS" subTitle="Our professionals" />
            <div className=" w-full">
                <Carousel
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
                    {BarberData.map((e) =>
                        <div className="justify-center !flex items-center py-4">
                            <div className="shadow-3xl w-fit rounded-lg px-4 py-2 ">
                                <div className="w-60 h-60 ">
                                    <Image className="rounded-md" preview={false} src={e.avatar} />
                                </div>
                                <div className="">
                                    <div className="text-[32px] text-[#005C78]">{e.username}</div>
                                    <Rate disabled defaultValue={e.rating} style={{ color: '#E88D67' }}></Rate>
                                    <div className="text-md">Read more</div>
                                </div>
                            </div>
                        </div>
                    )}
                </Carousel>
            </div>
        </>
    )
}

export default HomeBarber