//node_modules

import { Col, Divider, Flex, Modal, Row, Tag } from 'antd'
//components
//actions
//selector
import { useHomeSelector } from '../../../stores/home/selector'
import { setDialogDetailOrder } from '../../../stores/home/slice'
import { useAppDispatch } from '../../../stores'
import { CsText } from '../../../constants/styled'
import { useEffect } from 'react'
import { get_detail_order } from '../../../stores/home/actions'
import { formatMoney } from '../../../utils'
import { DeliveryStatus, PaymentStatus } from '../../../constants'
//function
//constants
//styled

const ManagerOrderDetail = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const { dialogDetailOrder, detailOrder: data } = useHomeSelector()

    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        dispatch(setDialogDetailOrder(null))
    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(get_detail_order({ orderId: dialogDetailOrder }))
    }, [dialogDetailOrder, dispatch])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(dialogDetailOrder)}
            onCancel={handleClose}
            footer={null}
            width={680}
        >
            <Flex vertical>
                <Flex vertical className=' justify-center items-center'>
                    <CsText size='20px' >Detail Order</CsText>
                    {data?.message !== "" && <CsText className='italic text-gray-400' size='12px' >{data?.message}</CsText>}
                </Flex>
                <Divider />
                <Flex vertical gap={20}>
                    <Flex justify='space-between' align='center'>
                        <Flex gap={4}>
                            <CsText className='font-semibold'>Order Id:</CsText>
                            <CsText copyable>{data?.data?._id}</CsText>
                        </Flex>
                        <Flex gap={4}>
                            <CsText className='font-semibold'>Created At:</CsText>
                            <CsText>{data?.data?.date}</CsText>
                        </Flex>
                    </Flex>
                    <Flex vertical gap={8}>
                        <CsText className='font-semibold'>Shipping info:</CsText>
                        <CsText className='pl-4'>{data?.data?.shippingInfo?.name}, {data?.data?.shippingInfo?.phone} | {data?.data?.shippingInfo?.address}, {data?.data?.shippingInfo?.commune}, {data?.data?.shippingInfo?.district}, {data?.data?.shippingInfo?.city}</CsText>
                    </Flex>
                    <Flex vertical gap={8}>
                        <CsText className='font-semibold'>Items ({data?.data?.products?.length})</CsText>
                        {data?.data?.products && data?.data?.products.map((e) =>
                            <Row align={'middle'} className='pl-4' gutter={[24, 24]}>
                                <Col span={12}>
                                    <CsText size='14px'>+ {e.product.name}</CsText>
                                </Col>
                                <Col className="justify-center flex" span={6}>
                                    <CsText size='14px'>x{e.quantity}</CsText>
                                </Col>
                                <Col className="justify-end flex" span={6}>
                                    <CsText size='14px'>{formatMoney(e.product.discountedPrice ? e.product.discountedPrice * e.quantity : e.product.price * e.quantity)} vnđ</CsText>
                                </Col>
                                <Divider className="my-1"></Divider>
                            </Row>
                        )}
                    </Flex>
                    <Flex justify='end'>
                        <Flex vertical className='w-1/2' justify='flex-start' gap={20}>
                            <Flex justify='space-between'>
                                <CsText className='font-semibold'>Shipping fee:</CsText>
                                <CsText>{formatMoney(data?.data?.shippingFee)} vnđ</CsText>
                            </Flex>
                            <Flex justify='space-between'>
                                <CsText className='font-semibold'>Total money:</CsText>
                                <CsText>{formatMoney(data?.data?.price)} vnđ</CsText>
                            </Flex>
                            <Flex justify='space-between'>
                                <CsText className='font-semibold'>Payment status:</CsText>
                                <Tag style={{ width: '100px', textAlign: 'center', margin: 0 }}
                                    color={data?.data?.paymentStatus === PaymentStatus.PAID ? 'green' : 'blue'}>{data?.data?.paymentStatus && data?.data?.paymentStatus.toUpperCase()}</Tag>
                            </Flex>
                            <Flex justify='space-between'>
                                <CsText className='font-semibold'>Delivery status:</CsText>
                                <Tag style={{ width: '100px', textAlign: 'center', margin: 0 }}
                                    color={data?.data?.deliveryStatus === DeliveryStatus.PENDING ? 'blue' : 'green'}>{data?.data?.deliveryStatus && data?.data?.deliveryStatus.toUpperCase()}</Tag>
                            </Flex>
                        </Flex>
                    </Flex>
                    <Divider />
                </Flex>
            </Flex>
        </Modal>
    )
}

export default ManagerOrderDetail