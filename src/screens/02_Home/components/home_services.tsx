//node_modules
import { Carousel, Flex, Image, Space, Typography } from "antd"
import { IoIosArrowForward } from "react-icons/io"
//components
import TitleHome from "../../../components/title_home"
//actions
//selector
//function
//constants
import { CustomArrow } from "../../../components/custom_arrow"
import { useNavigate } from "react-router-dom"
import { useAppDispatch } from "../../../stores"
import { useEffect } from "react"
import { get_all_category_service } from "../../../stores/home/actions"
import { useHomeSelector } from "../../../stores/home/selector"
import { formatSlug } from "../../../utils"
import { setIdCategory } from "../../../stores/home/slice"

//styled


const { Text } = Typography
const HomeServices = () => {
  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  // -------------------------- STATE -------------------------
  // -------------------------- REDUX -------------------------
  const { categoryService } = useHomeSelector()
  // -------------------------- FUNCTION ----------------------
  const handleClick = (name: string, idCategory: string) => {
    const slug = formatSlug(name)
    navigate(`services/${slug}/${idCategory}`)
    dispatch(setIdCategory(idCategory))
  }
  // -------------------------- EFFECT ------------------------
  useEffect(() => {
    dispatch(get_all_category_service())
  }, [dispatch])
  // -------------------------- RENDER ------------------------ 
  // -------------------------- MAIN --------------------------
  return (
    <div className="w-full mt-10">
      <TitleHome title="SERVICES" subTitle="Our services" />
      <div className='w-full'>
        {categoryService.length > 4 ? <Carousel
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
          {categoryService?.map((e) =>
            <div className="justify-center !flex items-center py-4">
              <Space className="shadow-3xl rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer" onClick={() => handleClick(e.name, e._id)}>
                <Flex vertical>
                  <Space className="w-[200px] h-[200px]">
                    <Image preview={false} className="rounded-2xl" width={'100%'} height={'100%'} src={e.images}></Image>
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
        </Carousel> :
          <Flex justify="center" align="center" gap={50} >
            {categoryService?.map((e) =>
              <Space className="shadow-3xl rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer" onClick={() => handleClick(e.name, e._id)}>
                <Flex vertical >
                  <Image preview={false} className="rounded-2xl" width={200} height={200} src={e.images}></Image>
                  <Flex justify="end" vertical className="rounded-b-2xl pl-4 pb-3">
                    <Text style={{ fontSize: '26px', color: '#005C78' }}>{e.name}</Text>
                    <div className="flex gap-2 cursor-pointer items-center hover:text-[#E88D67] transition-all duration-300">
                      <Text className="hover:text-[#E88D67] transition-all duration-300" style={{ fontSize: '14px', }}>Read more</Text>
                      <IoIosArrowForward />
                    </div>
                  </Flex>
                </Flex>
              </Space>
            )}
          </Flex>
        }


      </div>

    </div>
  )
}

export default HomeServices