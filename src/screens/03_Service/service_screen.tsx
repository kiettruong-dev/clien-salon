//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Button, Col, Divider, Flex, Image, Input, Pagination, PaginationProps, Rate, Row, Select, Tag, Typography } from "antd"
import { options, serviceData } from "./data"
import { formatMoney } from "../../utils"
import { IoIosSearch } from "react-icons/io"
import { useNavigate } from "react-router-dom"
const { Text } = Typography

const ServiceScreen = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    const onSearch = (e: any) => console.log(e.target.value);
    const onShowSizeChange: PaginationProps['onShowSizeChange'] = (current, pageSize) => {
        console.log(current, pageSize);
    };
    const handleClick = (id: string, category: string) => {
        const slug = category.replace(" ", "-")
        navigate(`/services/${slug}/${id}`)
    }
    // -------------------------- EFFECT ------------------------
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
                />
            </div>
            <Row gutter={[24, 24]} justify={'space-between'}>
                {serviceData.map((e) =>

                    <Col span={6} onClick={() => handleClick(e._id, e.category)}>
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
                defaultCurrent={3}
                total={50}
            />
        </div>
    )
}

export default ServiceScreen