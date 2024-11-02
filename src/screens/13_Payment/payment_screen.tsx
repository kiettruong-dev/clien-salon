//node_modules
//components
//actions
//selector
//function
//constants
//styled

import {Col, Divider, Flex, Row, Typography } from "antd"
import { useAppDispatch } from "../../stores"
import { useEffect, useState } from "react"
import { get_place_order } from "../../stores/home/actions"
import {  useParams } from "react-router-dom"
import { useHomeSelector } from "../../stores/home/selector"
import { CsText } from "../../constants/styled"
import { formatMoney } from "../../utils"
import Paypal from "./components/payment_paypal"
import { CgArrowsExchangeAlt } from "react-icons/cg";
import { Player } from '@lottiefiles/react-lottie-player'
import payment from '../../assets/payment.json'
import DialogPaymentResult from "./dialog/dialog_payment_result"
import { setDialogOrder, setDialogOrderFailed } from "../../stores/home/slice"
import DialogPaymentFailed from "./dialog/dialog_payment_failed"

const { Text } = Typography
const PaymentScreen = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    const { orderId } = useParams()
    // -------------------------- STATE -------------------------
    const [isSuccess, setIsSuccess] = useState(false)
    // -------------------------- REDUX -------------------------
    const { detailPlaceOrder, isFailed } = useHomeSelector()
    // -------------------------- FUNCTION ----------------------

    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(get_place_order({ orderId: orderId as string }))
    }, [dispatch, orderId])
    useEffect(() => {
        if (isSuccess === true) {
            dispatch(setDialogOrder(orderId))
        }
    }, [dispatch, isSuccess, orderId])
    useEffect(() => {
        if (isFailed !== "") {
            dispatch(setDialogOrderFailed(orderId))
        }
    }, [dispatch, isFailed, orderId])

    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Flex vertical>
            <Divider style={{ borderColor: '#005C78' }} orientation="left">
                <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '28px' }}>Payment</Text>
            </Divider>
            <Row gutter={[24, 24]}>
                <Col span={12}>
                    <Player
                        autoplay
                        loop
                        src={payment}
                    ></Player>
                </Col>
                <Col span={12}>

                    <Flex vertical gap={10}>
                        <CsText>Item ({detailPlaceOrder?.products?.length})</CsText>
                        {detailPlaceOrder?.products.map((e) =>

                            <Row gutter={[24, 24]} align={'middle'} justify="space-between" className="pl-4">
                                <Col span={12}>
                                    <CsText>{isFailed === "" ? e.product.name : ""}</CsText>
                                </Col>
                                <Col className="justify-center flex" span={6}>
                                    <CsText>{isFailed === "" ? e.quantity : 0}</CsText>
                                </Col>
                                <Col className="justify-end flex" span={6}>
                                    <CsText>{isFailed === "" ? formatMoney(e.product.discountedPrice ? e.product.discountedPrice * e.quantity : e.product.price * e.quantity):0} vnđ</CsText>
                                </Col>
                                <Divider className="my-1"></Divider>
                            </Row>
                        )}
                        <Flex justify="space-between" align="center">
                            <CsText>Shipping fee</CsText>
                            <CsText>{isFailed === "" ? formatMoney(detailPlaceOrder?.shippingFee) : 0} vnđ</CsText>
                        </Flex>
                        <Flex justify="space-between" align="center" className="mb-10">
                            <CsText>Total</CsText>
                            <Flex justify="center" align="center" gap={8}>
                                <CsText size="18px" className="text-[#E88D67]">{isFailed === "" ? formatMoney(detailPlaceOrder?.price):0} vnđ</CsText>
                                <CsText size="18px" className="text-[#E88D67]"><CgArrowsExchangeAlt size={20} /></CsText>
                                <CsText size="18px" className="text-[#E88D67]">${isFailed === "" ? formatMoney(Math.round(Number(detailPlaceOrder?.price) / 25000)):0}</CsText>
                            </Flex>
                        </Flex>
                        <Paypal setIsSuccess={setIsSuccess} amount={Math.round(Number(detailPlaceOrder?.price) / 25000)} payload={orderId} />
                    </Flex>
                </Col>
            </Row>
            <DialogPaymentFailed/>
            <DialogPaymentResult />
        </Flex>
    )
}

export default PaymentScreen