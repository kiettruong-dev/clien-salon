//node_modules
import { Button, Divider, Flex } from "antd"
//components
//actions
//selector
import { useHomeSelector } from "../../../stores/home/selector"
//function
import { formatMoney } from "../../../utils"
//constants
import { CsText } from "../../../constants/styled"
import { useNavigate } from "react-router-dom"
import { URL } from "../../../constants/menu/url_menu"
//styled
const CartProductSummary = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const { cardProduct } = useHomeSelector()

    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Flex className="shadow-3xl rounded-md p-4" vertical>
            <CsText size="24px" className="text-center">Order Summary</CsText>
            <Divider />
            <Flex vertical justify="space-between" align="start" gap={10} className="w-full">
                <Flex justify="space-between" className="w-full">
                    <CsText>{cardProduct?.totalItem} items: </CsText>
                    <CsText style={{ color: '#005C78' }} size="18px">
                        {formatMoney(cardProduct?.calculatorPrice)}đ
                    </CsText>
                </Flex>
                <Flex justify="space-between" className="w-full">
                    <CsText>Shipping fee: </CsText>
                    <CsText style={{ color: '#005C78' }} size="18px">
                        {formatMoney(cardProduct?.feeShip)}đ
                    </CsText>
                </Flex>
                <Divider style={{ margin: '10px 0' }} />
                <Flex justify="space-between" className="w-full">
                    <CsText>Total: </CsText>
                    <CsText style={{ color: '#E88D67' }} size="18px">
                        {formatMoney(cardProduct?.totalPrice)}đ
                    </CsText>
                </Flex>
            </Flex>
            <Divider />
            <Button onClick={() => navigate(URL.placeOrder, { state: cardProduct })} size="large" type="primary">Proceed to checkout</Button>
        </Flex>
    )
}

export default CartProductSummary