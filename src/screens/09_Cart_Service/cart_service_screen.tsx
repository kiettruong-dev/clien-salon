//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Button, Col, Divider, Flex, Image, Popconfirm, Row, Tag, Typography } from "antd"
import { useHomeSelector } from "../../stores/home/selector"
import { CsText } from "../../constants/styled"
import { convertMinutesToHours, formatMoney } from "../../utils"
import { FaRegTrashCan } from "react-icons/fa6"
import { clientApi } from "../../apis/home"
import { useEffect, useState } from "react"
import { useAppDispatch } from "../../stores"
import { get_card_service } from "../../stores/home/actions"
import { useNavigate } from "react-router-dom"
import { TYPE_BOOKING } from "../../constants"

const { Text } = Typography
const CartServiceScreen = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    const [refresh, setRefresh] = useState(Date.now())
    // -------------------------- REDUX -------------------------
    const { cardService } = useHomeSelector()
    // -------------------------- FUNCTION ----------------------
    const handleDeleteService = async (serviceId: string) => {
        const result = await clientApi.delete_card_service(serviceId)
        if (result.message === 'success') {
            setRefresh(Date.now())
        }
    }

    const handleClick = () => {

        const types = cardService?.services.map(e => e.type.name)
        const serviceId = cardService?.services.map(e => e._id)

        navigate(`/booking`, {
            state: {
                serviceId,
                typeService: types,
                service: cardService?.services,
                price: cardService?.totalPrice,
                serviceDuration: cardService?.totalDuration,
                type: TYPE_BOOKING.FORM_CART
            }
        })

    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(get_card_service())
    }, [refresh, dispatch])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <div>
            <Divider style={{ borderColor: '#005C78' }} orientation="left">
                <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '28px' }}>Cart Service</Text>
            </Divider>
            <Row gutter={[24, 24]} className="w-full" justify={'space-between'}>
                <Col span={17}>
                    {
                        cardService?.services.map((e) =>

                            <Flex className="w-full">
                                <Flex vertical className="w-full">
                                    <Flex justify="space-between" align="center" gap={20}>
                                        <Flex gap={20}>
                                            <Image className="rounded-md" width={80} height={80} src={e.images[0]}></Image>
                                            <Flex vertical>
                                                <CsText size="20px">{e.name}</CsText>
                                                <Flex gap={5}>
                                                    <CsText >Price:</CsText>
                                                    <CsText className={`${e?.discountedPrice ? 'text-gray-300' : 'text-[#E88D67]'}`} delete={e?.discountedPrice ? true : false} >{formatMoney(e?.price)}đ</CsText>
                                                    {e?.discountedPrice
                                                        ?
                                                        <Flex align="center" gap={10}>
                                                            <CsText className="text-[#E88D67]">{formatMoney(e.discountedPrice)}đ</CsText>
                                                            <Tag color="gold">-{e.discount}%</Tag>
                                                        </Flex>
                                                        : ""
                                                    }
                                                </Flex>
                                                <Flex gap={5}>
                                                    <CsText >Duration:</CsText>
                                                    <CsText>{e.duration} minutes</CsText>
                                                </Flex>
                                            </Flex>
                                        </Flex>
                                        <Popconfirm
                                            title="Remove service"
                                            description="Are you sure to delete this service?"
                                            onConfirm={() => handleDeleteService(e._id)}
                                            okText="Yes"
                                            cancelText="No"
                                        >

                                            <FaRegTrashCan className="hover:text-red-500 transition-all duration-300 cursor-pointer" size={25} />
                                        </Popconfirm>
                                    </Flex>
                                    <Divider className="border border-[#005C78]" />
                                </Flex>
                            </Flex>
                        )
                    }
                </Col>
                <Col span={6}>
                    <Flex className="shadow-3xl rounded-md p-4" vertical>
                        <CsText size="24px" className="text-center">Order Summary</CsText>
                        <Divider />
                        <Flex vertical justify="space-between" align="start" gap={10} className="w-full">
                            <Flex justify="space-between" className="w-full">
                                <CsText>Total money: </CsText>
                                <CsText style={{ color: '#E88D67' }} size="18px">
                                    {formatMoney(cardService?.totalPrice)}đ
                                </CsText>
                            </Flex>
                            <Flex justify="space-between" className="w-full">
                                <CsText>Estimated time: </CsText>
                                <CsText style={{ color: '#E88D67' }} size="18px">
                                    {convertMinutesToHours(Number(cardService?.totalDuration))}
                                </CsText>
                            </Flex>
                        </Flex>
                        <Divider />
                        <Button onClick={handleClick} size="large" type="primary">Booking</Button>
                    </Flex>
                </Col>
            </Row>

        </div>
    )
}

export default CartServiceScreen