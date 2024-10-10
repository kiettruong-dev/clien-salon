//node_modules
import { Button, Col, Divider, Empty, Flex, Image, Input, Pagination, PaginationProps, Rate, Row, Select, Tag, Typography } from "antd"
import { useEffect, useState } from "react"
import { IoIosSearch } from "react-icons/io"
import { useNavigate } from "react-router-dom"
//components
//actions
import { get_category_filter_service } from "../../stores/home/actions"
//selector
import { useAppDispatch } from "../../stores"
import { useHomeSelector } from "../../stores/home/selector"
//function
import { formatMoney, formatSlug } from "../../utils"
//constants
import { options } from "./data"
//styled


const { Text } = Typography

const ServiceScreen = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    const [searchValue, setSearchValue] = useState<string>("")
    const [sortValue, setSortValue] = useState<string>("")
    const [pageSizeValue, setPageSizeValue] = useState<number>(10)
    const [currentValue, setCurrentValue] = useState<number>(1)
    // -------------------------- REDUX -------------------------
    const { idCategory, listServiceByCategory, total } = useHomeSelector()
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
        navigate(`/services/${slug}/${id}`)
    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        const queryParams = {
            skip: (currentValue - 1) * pageSizeValue,
            limit: pageSizeValue,
            search: searchValue || undefined,
            sort: sortValue || undefined,

        };

        dispatch(get_category_filter_service({
            categoryId: idCategory as string,
            queryParams
        }));
    }, [idCategory, dispatch, searchValue, sortValue, currentValue, pageSizeValue]);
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
                            <Col span={6} onClick={() => handleClick(e._id, e.category.name)}>
                                <div className="w-full h-fit shadow-3xl p-5 rounded-xl cursor-pointer hover:scale-105 transition-all duration-300">
                                    <Flex vertical gap={10}>
                                        <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '20px' }}>{e.name}</Text>
                                        <Rate defaultValue={e.ratings} disabled></Rate>
                                        <Image preview={false} className="rounded-lg" src={e.images[0]}></Image>
                                        <Flex justify="space-between" align="center">
                                            <Tag className="flex items-center gap-2 text-base" color="gold">
                                                {e.duration} minutes
                                            </Tag>
                                            <Text style={{ fontSize: '18px' }}>{formatMoney(e.price)}đ</Text>
                                        </Flex>
                                        <Button style={{ background: '#005C78' }} type="primary">Booking now</Button>
                                    </Flex>
                                </div>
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