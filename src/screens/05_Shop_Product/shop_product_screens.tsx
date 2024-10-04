//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Badge, Carousel, Checkbox, Col, Divider, Flex, GetProp, Image, Input, Pagination, PaginationProps, Rate, Row, Select, Slider, Typography } from "antd"
import { CsText } from "./styled"
import { CustomArrow } from "../../components/custom_arrow"
import { BrandProductData, CategoryProductData, options, productData } from "./data"
import { useState } from "react"
import { formatMoney } from "../../utils"
import { IoIosSearch } from "react-icons/io"
import { useNavigate } from "react-router-dom"


const { Text } = Typography
const ShopProductScreens = () => {

  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  // -------------------------- STATE -------------------------
  const [priceMax, setPriceMax] = useState<number>(500000);
  const [priceMin, setPriceMin] = useState<number>(10000);
  // -------------------------- REDUX -------------------------
  // -------------------------- FUNCTION ----------------------
  const onSearch = (e: any) => console.log(e.target.value);
  const handleGetRate = (e: number) => {
    console.log('e: ', e);

  }
  const onChangeSlider = (value: number[]) => {
    console.log('onChange: ', value[1]);
    setPriceMax(value[1])
    setPriceMin(value[0])

  };
  const onChange: GetProp<typeof Checkbox.Group, 'onChange'> = (checkedValues) => {
    console.log('checked = ', checkedValues);
  };

  const handleClick = (id: string, category: string) => {
    const slug = category.replace(" ", "-")
    navigate(`/products/${slug}/${id}`)
  }
  const onShowSizeChange: PaginationProps['onShowSizeChange'] = (current, pageSize) => {
    console.log(current, pageSize);
  };
  // -------------------------- EFFECT ------------------------
  // -------------------------- RENDER ------------------------ 
  // -------------------------- MAIN --------------------------
  return (
    <Flex vertical className="mb-20">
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

      <Row gutter={[24, 24]} justify={'space-between'} className="mt-10" >
        <Col span={5}>
          <Flex vertical>
            <Flex vertical gap={10}>
              <CsText size="24px">Category</CsText>
              <Checkbox.Group onChange={onChange} >
                <Flex vertical gap={10}>
                  {CategoryProductData.map((e) =>
                    <Checkbox className="text-base" value={e.name}>{e.name}</Checkbox>
                  )}
                </Flex>
              </Checkbox.Group>
              <Divider style={{ borderColor: '#d6d6d6' }} />
              <CsText size="24px">Price</CsText>
              <Slider
                tooltip={{
                  formatter: formatMoney,
                }}
                max={500000}
                min={10000}
                range
                onChange={onChangeSlider}
                defaultValue={[1, 500000]}
              />
              <Flex justify="space-between" align="center">
                <CsText>{formatMoney(priceMin)}đ</CsText>
                <CsText>{formatMoney(priceMax)}đ</CsText>
              </Flex>
              <Divider style={{ borderColor: '#d6d6d6' }} />

              <CsText size="24px">Rate</CsText>
              {[1, 2, 3, 4, 5].reverse().map((e) =>

                <div className="hover:bg-[#dde8fa] p-3 rounded-md" onClick={() => handleGetRate(e)}>
                  <Rate className="text-[#E88D67] " disabled defaultValue={e} ></Rate>
                </div>
              )}

              <Divider style={{ borderColor: '#d6d6d6' }} />

              <CsText size="24px">Brand</CsText>
              <Checkbox.Group onChange={onChange} >
                <Flex vertical gap={10}>
                  {BrandProductData.map((e) =>
                    <Checkbox className="text-base" value={e.name}>{e.name}</Checkbox>
                  )}
                </Flex>
              </Checkbox.Group>
            </Flex>
          </Flex>
        </Col>
        <Col span={18}>
          <div className="flex items-end justify-end mb-10 gap-2">
            <div className="w-[50%] right-0  ">
              <Input
                placeholder="Name product"
                allowClear
                suffix={<IoIosSearch size={20} />}
                size="large"
                onChange={onSearch}
              />
            </div>
            <Select
              size="large"
              showSearch
              style={{ width: 200 }}
              placeholder="Search to Select"
              defaultValue={['All']}
              optionFilterProp="label"
              filterSort={(optionA, optionB) =>
                (optionA?.label ?? '').toLowerCase().localeCompare((optionB?.label ?? '').toLowerCase())
              }
              options={options}
            />
          </div>
          <Row gutter={[32, 32]} justify={'start'}>
            {productData.map((e) =>
              <Col span={8}>
                <Flex vertical gap={8} className="w-full h-fit cursor-pointer p-2 shadow-md rounded-2xl">
                  {e.discount ?

                    <Badge.Ribbon text={`${e.discount}%`} color="#E88D67">
                      <div className="w-full h-full">
                        <Image className="rounded-2xl" src={e.images[0]}></Image>
                      </div>
                    </Badge.Ribbon> : <div className="w-full h-full">
                      <Image className="rounded-2xl" src={e.images[0]}></Image>
                    </div>
                  }
                  <Flex vertical onClick={() => handleClick(e._id, e.category)}>
                    <Text style={{ fontSize: '20px', color: '#005C78' }} ellipsis>{e.name}</Text>
                    <Flex align="center" justify="space-between">
                      <Text style={{ fontSize: '16px', color: '#E88D67' }}>{formatMoney(e.price)}đ</Text>
                      <Rate style={{ fontSize: '14px' }} defaultValue={e.totalRatings} disabled ></Rate>
                    </Flex>
                  </Flex>
                </Flex>
              </Col>
            )}
          </Row>
          <Pagination
            align="end"
            showSizeChanger
            onShowSizeChange={onShowSizeChange}
            defaultCurrent={1}
            total={50}
          />
        </Col>
      </Row>
    </Flex>
  )
}

export default ShopProductScreens