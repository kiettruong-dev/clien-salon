//node_modules
import { useEffect, useState } from "react"
import { Button, Col, Divider, Flex, Image, message, Popconfirm, Row, Tag } from "antd"
import { FaMinus, FaPlus, FaRegTrashCan } from "react-icons/fa6"
//components
//actions
import { clientApi } from "../../../apis/home"
//selector
import { get_card_product } from "../../../stores/home/actions"
import { useAppDispatch } from "../../../stores"
import { useHomeSelector } from "../../../stores/home/selector"
//function
import { formatMoney } from "../../../utils"
//constants
//styled
import { CsText } from "../../../constants/styled"



const CartProductInfo = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()

    // -------------------------- STATE -------------------------
    const [refresh, setRefresh] = useState(Date.now())

    // -------------------------- REDUX -------------------------
    const { cardProduct } = useHomeSelector()

    // -------------------------- FUNCTION ----------------------
    const handlePlus = async (quantity: number, stock: number, productId: string) => {

        const value = quantity + 1
        if (value <= stock) {
            const result = await clientApi.inc_quantity(productId)
            if (result) {
                setRefresh(Date.now())
            }

        } else {

            message.warning("Quantity must be less than stock")
        }
    }
    const handleMinus = async (quantity: number, productId: string) => {
        const value = quantity - 1;
        if (value > 0) {
            const result = await clientApi.dec_quantity(productId)
            if (result) {

                setRefresh(Date.now())
            }
        } else {

            message.warning("Quantity must be greater than 0")
        }
    }
    const handleDeleteProduct = async (productId: string) => {
        const result = await clientApi.delete_card_product(productId)
        if (result.message === 'success') {
            setRefresh(Date.now())
        }
    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(get_card_product())
    }, [refresh, dispatch])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <> {
            cardProduct?.products.map((e) =>

                <Flex className="w-full">
                    <Flex vertical className="w-full">
                        <Flex justify="space-between" align="center" gap={20}>
                            <Row className="w-full" align={'middle'} justify={'space-between'} gutter={[24, 24]}>
                                <Col span={16}>
                                    <Flex gap={20}>
                                        <Image className="rounded-md" width={80} height={80} src={e.product?.images[0]}></Image>
                                        <Flex vertical>
                                            <CsText size="20px">{e.product?.name}</CsText>
                                            <Flex gap={5}>
                                                <CsText >Price:</CsText>
                                                <CsText className={`${e?.product?.discountedPrice ? 'text-gray-300' : 'text-[#E88D67]'}`} delete={e?.product?.discountedPrice ? true : false} >{formatMoney(e.product?.price)}đ</CsText>
                                                {e?.product?.discountedPrice
                                                    ?
                                                    <Flex align="center" gap={10}>
                                                        <CsText className="text-[#E88D67]">{formatMoney(e.product.discountedPrice)}đ</CsText>
                                                        <Tag color="gold">-{e.product.discount}%</Tag>
                                                    </Flex>
                                                    : ""
                                                }
                                            </Flex>
                                            <Flex gap={5}>
                                                <CsText >Brand:</CsText>
                                                <CsText>{e.product?.brand}</CsText>
                                            </Flex>
                                        </Flex>
                                    </Flex>
                                </Col>
                                <Col span={7}>
                                    <Flex gap={10} align="center">
                                        <Flex align="center" gap={8}>
                                            <Button
                                                disabled={e.quantity === 1}
                                                onClick={() => handleMinus(e.quantity, e.product?._id as string)}
                                                color="default"
                                                variant="text">
                                                <FaMinus />
                                            </Button>
                                            <CsText className="px-4 border-[#005C78] border-x-2">{e.quantity}</CsText>
                                            <Button
                                                disabled={e.quantity >= Number(e.product?.stock)}
                                                onClick={() => handlePlus(e.quantity, Number(e.product?.stock), e.product?._id as string)}
                                                color="default"
                                                variant="text">
                                                <FaPlus />
                                            </Button>

                                        </Flex>
                                    </Flex>
                                </Col>
                                <Col span={1}>
                                    <Popconfirm
                                        title="Remove service"
                                        description="Are you sure to delete this service?"
                                        onConfirm={() => handleDeleteProduct(e.product?._id as string)}
                                        okText="Yes"
                                        cancelText="No"
                                    >
                                        <FaRegTrashCan className="hover:text-red-500 transition-all duration-300 cursor-pointer" size={25} />
                                    </Popconfirm>
                                </Col>
                            </Row>
                        </Flex>
                        <Divider className="border border-[#005C78]" />
                    </Flex>
                </Flex>
            )
        }</>
    )
}

export default CartProductInfo