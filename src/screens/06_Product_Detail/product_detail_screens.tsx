//node_modules
import { Divider, Flex, Row, Tabs, TabsProps, Typography } from "antd"
//components

import DialogReview from "./dialog/dialog_review"
import ProductImage from "./components/product_image"
import ProductInfo from "./components/product_info"
import ProductOther from "./components/product_other"
import ProductTabReview from "./components/product_tab_review"
//actions
//selector
//function
//constants
//styled
import { CsText } from "./styled"
import { useAppDispatch } from "../../stores"
import { useHomeSelector } from "../../stores/home/selector"
import { useEffect } from "react"
import { get_detail_product } from "../../stores/home/actions"
import { useParams } from "react-router-dom"


const { Text, Paragraph } = Typography
const ProductDetailScreens = () => {
    // -------------------------- VAR ---------------------------
    const { productId } = useParams()
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    const { detailProduct } = useHomeSelector()
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(get_detail_product({ productId: productId as string }))
    }, [dispatch, productId])
    // -------------------------- RENDER ------------------------
    const items: TabsProps['items'] = [
        {
            key: '1',
            label: <CsText className="mt-6 mb-4" size="20px">Description</CsText>
            ,
            children: <Paragraph>
                <div className="font-sans text-justify" dangerouslySetInnerHTML={{ __html: detailProduct?.description as string }} />
            </Paragraph>,
        },
        {
            key: '2',
            label: <CsText className="mt-6 mb-4" size="20px">Reviews</CsText>,
            children: <ProductTabReview />,
        },

    ];
    // -------------------------- MAIN --------------------------
    return (
        <div className="w-full">
            <Divider style={{ borderColor: '#005C78' }} orientation="left">
                <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '28px' }}>{detailProduct?.name}</Text>
            </Divider>
            <Flex className="w-full" vertical>
                <Row gutter={[24, 24]} justify={'space-between'} align={'top'} className="w-full">
                    <ProductImage />
                    <ProductInfo />
                </Row>
                <Tabs className="mt-10" defaultActiveKey="1" items={items} />
            </Flex>
            <DialogReview />
            <Divider>
                <Text style={{ fontSize: '14px', color: '#E88D67', fontFamily: 'Roboto', fontWeight: '600', letterSpacing: '4px' }}>OTHER CUSTOMER ALSO BUY</Text>
            </Divider>
            <ProductOther category={detailProduct?.category.name as string} />
        </div >
    )


}

export default ProductDetailScreens