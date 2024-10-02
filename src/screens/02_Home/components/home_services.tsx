//node_modules
import { Carousel, Flex, Image, Space, Typography } from "antd"
import { IoIosArrowForward } from "react-icons/io"
//components
import TitleHome from "../../../components/title_home"
//actions
//selector
//function
//constants
import { CategoryServiceData } from "../data"
import { CustomArrow } from "../../../components/custom_arrow"
import { useNavigate } from "react-router-dom"

//styled


const { Text } = Typography
const HomeServices = () => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  // -------------------------- STATE -------------------------
  // -------------------------- REDUX -------------------------
  // -------------------------- FUNCTION ----------------------
  const handleClick = (slug: string) => {
    navigate(`services/${slug}`)
  }
  // -------------------------- EFFECT ------------------------
  // -------------------------- RENDER ------------------------ 
  // -------------------------- MAIN --------------------------
  return (
    <div className="w-full mt-10">
      <TitleHome title="SERVICES" subTitle="Our services" />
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
          {CategoryServiceData.map((e) =>
            <div className="justify-center !flex items-center py-4">
              <Space className="shadow-3xl rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer" onClick={() => handleClick("abc")}>
                <Flex vertical>
                  <Space className="w-[200px] h-[200px]">
                    <Image preview={false} className="rounded-2xl" width={'100%'} height={'100%'} src={e.image}></Image>
                  </Space>
                  <Flex justify="end" vertical className="rounded-b-2xl pl-4 pb-3">
                    <Text style={{ fontSize: '26px', color: '#005C78' }}>{e.name}</Text>
                    <div className="flex gap-2 cursor-pointer items-center hover:text-[#E88D67] transition-all duration-300">
                      <Text className="hover:text-[#E88D67] transition-all duration-300" style={{ fontSize: '14px', }}>Read more</Text>
                      <IoIosArrowForward />
                    </div>
                  </Flex>
                </Flex>
              </Space>
            </div>
          )}
        </Carousel>
      </div>

    </div>
  )
}

export default HomeServices