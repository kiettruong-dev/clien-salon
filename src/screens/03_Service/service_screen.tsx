//node_modules
import { Badge, Button, Col, Divider, Empty, Flex, Image, Input, message, Pagination, PaginationProps, Rate, Row, Select, Tag, Typography } from "antd"
import { useEffect, useState } from "react"
import { IoIosSearch } from "react-icons/io"
import { useNavigate, useParams } from "react-router-dom"
//components
//actions
import { get_card_service, get_category_filter_service } from "../../stores/home/actions"
//selector
import { useAppDispatch } from "../../stores"
import { useHomeSelector } from "../../stores/home/selector"
//function
import { formatMoney, formatSlug } from "../../utils"
//constants
import { options } from "./data"
import { clientApi } from "../../apis/home"
//styled


const { Text } = Typography

const ServiceScreen = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const { categoryId } = useParams()
    // -------------------------- STATE -------------------------
    const [searchValue, setSearchValue] = useState<string>("")
    const [sortValue, setSortValue] = useState<string>("")
    const [pageSizeValue, setPageSizeValue] = useState<number>(10)
    const [currentValue, setCurrentValue] = useState<number>(1)
    const [refresh, setRefresh] = useState(Date.now())
    // -------------------------- REDUX -------------------------
    const { listServiceByCategory, total } = useHomeSelector()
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
    const handleClick = (id: string, category: string) => {
        const slug = formatSlug(category)
        navigate(`/service/${slug}/${id}`)
    }
    const handleAddToCard = async (serviceId: string) => {
        try {

            const result = await clientApi.add_card_service(serviceId)
            if (result) {
                message.success('Add to service card success')
                setRefresh(Date.now())
            }
        } catch (error) {
            console.log('error: ', error);
            const messageErr = (error as any).response.data.message;
            message.open({
                type: 'error',
                content: `${messageErr}`,
                duration: 1.2
            })
            if (!messageErr) {
                message.error({
                    content: `Server error, please try again in a few minutes`,
                    duration: 1.2
                })
            }

        }
    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(get_card_service())
    }, [refresh, dispatch])

    useEffect(() => {
        const queryParams = {
            skip: (currentValue - 1) * pageSizeValue,
            limit: pageSizeValue,
            search: searchValue || undefined,
            sort: sortValue || undefined,

        };

        dispatch(get_category_filter_service({
            categoryId: categoryId as string,
            queryParams
        }));
    }, [categoryId, dispatch, searchValue, sortValue, currentValue, pageSizeValue]);
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <div className="h-fit w-full pb-4">
            <Divider style={{ borderColor: '#005C78' }} orientation="left">
                <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '28px' }}>Hair cut</Text>
            </Divider>
            <div className="flex items-end justify-end mb-5 gap-2">
                <div className="w-[30%] right-0  ">
                    <Input
                        placeholder="Name service"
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
            {listServiceByCategory?.length > 0
                ?
                <>
                    <Row gutter={[24, 24]} justify={'start'}>
                        {listServiceByCategory.map((e) =>

                            <Col span={6} >
                                {
                                    e.discount ?
                                        <Badge.Ribbon text={`${e.discount}%`} color="#E88D67">
                                            <div className="w-full h-fit shadow-3xl p-5 rounded-xl cursor-pointer hover:scale-105 transition-all duration-300">
                                                <Flex vertical gap={10} >
                                                    <div onClick={() => handleClick(e._id, e.category.name)}>
                                                        <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '20px' }}>{e.name}</Text>
                                                        <Rate allowHalf defaultValue={e.ratings} disabled></Rate>
                                                        <Image preview={false} className="rounded-lg" src={e.images[0]}></Image>
                                                        <Flex justify="space-between" align="center">
                                                            <Tag className="flex items-center gap-2 text-base" color="gold">
                                                                {e.duration} minutes
                                                            </Tag>
                                                            <Text style={{ fontSize: '18px' }}>{formatMoney(e.discountedPrice || e.price)}đ</Text>
                                                        </Flex>
                                                    </div>
                                                    <Button onClick={() => handleAddToCard(e._id)} style={{ background: '#005C78' }} type="primary">Add to cart</Button>
                                                </Flex>
                                            </div>
                                        </Badge.Ribbon>
                                        : <div className="w-full h-fit shadow-3xl p-5 rounded-xl cursor-pointer hover:scale-105 transition-all duration-300">
                                            <Flex vertical gap={10} >
                                                <div onClick={() => handleClick(e._id, e.category.name)}>
                                                    <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '20px' }}>{e.name}</Text>
                                                    <Rate allowHalf defaultValue={e.ratings} disabled></Rate>
                                                    <Image preview={false} className="rounded-lg" src={e.images[0]}></Image>
                                                    <Flex justify="space-between" align="center">
                                                        <Tag className="flex items-center gap-2 text-base" color="gold">
                                                            {e.duration} minutes
                                                        </Tag>
                                                        <Text style={{ fontSize: '18px' }}>{formatMoney(e.discountedPrice || e.price)}đ</Text>
                                                    </Flex>
                                                </div>
                                                <Button onClick={() => handleAddToCard(e._id)} style={{ background: '#005C78' }} type="primary">Add to cart</Button>
                                            </Flex>
                                        </div>
                                }
                            </Col>
                        )}
                    </Row>
                    <Pagination
                        align="end"
                        showSizeChanger
                        onShowSizeChange={onShowSizeChange}
                        defaultCurrent={1}
                        total={total}
                        onChange={onChangeCurrent}
                    />
                </>
                :
                <Empty />
            }

        </div>
    )
}

export default ServiceScreen