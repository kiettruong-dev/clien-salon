//node_modules
import { Button, Col, Divider, Flex, Row, Typography } from "antd"
import { useEffect } from "react"
import { Player } from "@lottiefiles/react-lottie-player"
import { useNavigate } from "react-router-dom"
//components
import CartProductSummary from "./components/cart_product_summary"
import CartProductInfo from "./components/cart_product_info"
//actions
//selector
import { useHomeSelector } from "../../stores/home/selector"
import { useAppDispatch } from "../../stores"
import { get_card_product } from "../../stores/home/actions"
//function
//constants
import { URL } from "../../constants/menu/url_menu"
import shoppingNow from '../../assets/shopping_now.json'
//styled


const { Text } = Typography
const CartProductScreen = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const { cardProduct } = useHomeSelector()
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(get_card_product())
    }, [dispatch])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <div>
            <Divider style={{ borderColor: '#005C78' }} orientation="left">
                <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '28px' }}>Cart Product</Text>
            </Divider>
            {Number(cardProduct?.totalItem) <= 0 
            ?
                <Flex align="center" justify="center" className="w-full ">
                    <Flex justify="center" align="center"   >
                        <Button onClick={()=>navigate(URL.products)} size="large" type="primary">Shopping Now</Button>
                        <div className="w-[450px] h-[450px]">
                            <Player
                                autoplay
                                loop
                                src={shoppingNow}
                            />
                        </div>
                    </Flex>
                </Flex>
            :
            <Row gutter={[24, 24]} className="w-full" justify={'space-between'}>
                <Col span={17}>
                   <CartProductInfo/>
                </Col>
                <Col span={6}>
                    <CartProductSummary/>
                </Col>
            </Row>
            }
        </div>
    )
}

export default CartProductScreen