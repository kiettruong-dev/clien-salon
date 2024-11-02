//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Badge, Button, Carousel, Checkbox, Col, Divider, Flex, GetProp, Image, Input, Pagination, PaginationProps, Rate, Row, Select, Slider, Typography } from "antd"
import { CsText } from "./styled"
import { CustomArrow } from "../../components/custom_arrow"
import { BrandProductData, options } from "./data"
import { useEffect, useState } from "react"
import { formatMoney, formatSlug } from "../../utils"
import { IoIosSearch } from "react-icons/io"
import { useLocation, useNavigate } from "react-router-dom"
import { useAppDispatch } from "../../stores"
import { get_all_category_product, get_filter_product } from "../../stores/home/actions"
import { useHomeSelector } from "../../stores/home/selector"
import { Player } from "@lottiefiles/react-lottie-player"
import notFound from '../../assets/no-data.json'


const { Text } = Typography
const ShopProductScreens = () => {

  // -------------------------- VAR ---------------------------
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const { listProduct, priceMin: min, priceMax: max, total, categoryProduct } = useHomeSelector()
  // -------------------------- STATE -------------------------
  const [searchValue, setSearchValue] = useState<string>("")
  const [sortValue, setSortValue] = useState<string>("")
  const [pageSizeValue, setPageSizeValue] = useState<number>(10)
  const [currentValue, setCurrentValue] = useState<number>(1)
  const [priceMax, setPriceMax] = useState<number>(max);
  const [priceMin, setPriceMin] = useState<number>(min);
  const [starValue, setStarValue] = useState<number>(0);
  const [brandValue, setBrandValue] = useState<string[]>([])
  const [categoryValue, setCategoryValue] = useState<string[]>([])
  // -------------------------- REDUX -------------------------
  // -------------------------- FUNCTION ----------------------
  const onSearch = (e: any) => setSearchValue(e.target.value);
  const onSelect = (value: any) => setSortValue(value)

  const onChangeCurrent: PaginationProps['onChange'] = (page) => {
    setCurrentValue(page);
  };

  const onShowSizeChange: PaginationProps['onShowSizeChange'] = (current, pageSize) => {
    setCurrentValue(current);
    setPageSizeValue(pageSize)
  };
  const handleGetRate = (e: number) => {
    setStarValue(e)

  }
  const onChangeSlider = (value: number[]) => {
    setPriceMax(value[1])
    setPriceMin(value[0])

  };
  const onChangeBrand: GetProp<typeof Checkbox.Group, 'onChange'> = (checkedValues) => {
    setBrandValue(checkedValues as string[]);
  };
  const onChangeCategory: GetProp<typeof Checkbox.Group, 'onChange'> = (checkedValues) => {
    setCategoryValue(checkedValues as string[]);
  };

  const handleClick = (id: string, category: string) => {
    const slug = formatSlug(category)
    navigate(`/products/${slug}/${id}`)
  }
  // -------------------------- EFFECT ------------------------
  useEffect(() => {
    const queryParams = {
      skip: (currentValue - 1) * pageSizeValue,
      limit: pageSizeValue,
      search: searchValue || undefined,
      sort: sortValue || undefined,
      star: starValue,
      minPrice: priceMin,
      maxPrice: priceMax,
      brand: brandValue,
      category: categoryValue
    }

    dispatch(get_filter_product({
      queryParams
    }))
  }, [dispatch, currentValue, pageSizeValue, searchValue, sortValue, starValue, priceMin, priceMax, brandValue, categoryValue, location])
  useEffect(() => {
    dispatch(get_all_category_product())
  }, [dispatch])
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
        {categoryProduct.map((e) =>
          <div className="justify-center !flex items-center gap-3 py-4">
            <Flex className="shadow-3xl p-3 rounded-md w-[90%]" gap={10} align="center">
              <Image preview={false} width={30} height={30} src={e.images}></Image>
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
              <Checkbox.Group onChange={onChangeCategory} >
                <Flex vertical gap={10}>
                  {categoryProduct.map((e) =>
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
                max={max}
                min={min}
                range
                onChange={onChangeSlider}
                defaultValue={[min, max]}
              />
              <Flex justify="space-between" align="center">
                <CsText>{formatMoney(priceMin)}đ</CsText>
                <CsText>{formatMoney(priceMax)}đ</CsText>
              </Flex>
              <Divider style={{ borderColor: '#d6d6d6' }} />

              <Flex justify="space-between" align="center">
                <CsText size="24px">Rate</CsText>
                <Button type="primary" onClick={() => setStarValue(0)}>Clear</Button>
              </Flex>
              {[1, 2, 3, 4, 5].reverse().map((e) =>

                <div className={`hover:bg-[#dde8fa] p-3 rounded-md ${e === starValue ? 'bg-[#dde8fa]' : ''}`} onClick={() => handleGetRate(e)}>
                  <Rate className="text-[#E88D67] " disabled defaultValue={e} ></Rate>
                </div>
              )}

              <Divider style={{ borderColor: '#d6d6d6' }} />

              <CsText size="24px">Brand</CsText>
              <Checkbox.Group onChange={onChangeBrand} >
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
              onChange={onSelect}
            />
          </div>

          {total > 0 ?
            <>
              <Row gutter={[32, 32]} justify={'start'}>
                {listProduct.map((e) =>
                  <Col span={8}>
                    <Flex vertical gap={8} className="w-full h-full cursor-pointer p-2 shadow-md rounded-2xl">
                      {e.discount ?
                        <Badge.Ribbon text={`${e.discount}%`} color="#E88D67">
                          <div className="w-full h-full">
                            <Image className="rounded-2xl" src={e.images[0]}></Image>
                          </div>
                        </Badge.Ribbon> : <div className="w-full h-full">
                          <Image className="rounded-2xl" src={e.images[0]}></Image>
                        </div>
                      }
                      <Flex vertical onClick={() => handleClick(e._id, e.category.name)}>
                        <Text style={{ textAlign: 'end', fontSize: '14px', color: '#c4c4c4' }} italic>Sold {e.sold}</Text>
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
                showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
                showSizeChanger
                onShowSizeChange={onShowSizeChange}
                defaultCurrent={1}
                total={total}
                onChange={onChangeCurrent}

              />

            </>
            :
            <Flex justify='center' align='center' className='w-full'>
              <div className='w-[550px] h-[550px]'>
                <Player
                  autoplay
                  loop
                  src={notFound}
                ></Player>
              </div>
            </Flex>
          }
        </Col>

      </Row>
    </Flex>
  )
}

export default ShopProductScreens