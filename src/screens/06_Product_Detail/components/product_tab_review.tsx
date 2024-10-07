//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Avatar, Button, Col, Flex, List, Progress, Rate, Row } from "antd"
import { CsText } from "../styled"
import { CiStar } from "react-icons/ci"
// import { dataProductItem } from "../data"
import dayjs from "dayjs"
import { setDialogProductReview } from "../../../stores/products/slice"
import { useAppDispatch } from "../../../stores"
import { useHomeSelector } from "../../../stores/home/selector"

const ProductTabReview = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const {detailProduct} = useHomeSelector()
    // -------------------------- FUNCTION ----------------------
    const handleReview = (userId: string) => {
        dispatch(setDialogProductReview(userId))
    }
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Flex vertical gap={50} className="w-full">
            <Row gutter={[24, 24]} className="w-full" justify={'space-between'} align={'middle'}>
                <Col className="items-end justify-center w-full flex" span={8}>
                    <Flex align="center" vertical gap={8}>
                        <CsText size="40px" className="flex items-center gap-2 text-[#E88D67]" >{detailProduct?.totalRatings}</CsText>
                        <Rate className="text-[#E88D67]" allowHalf defaultValue={detailProduct?.totalRatings} disabled ></Rate>
                        <CsText size="16px" italic className="flex items-center" >{detailProduct?.ratings.length} reviewer and comments</CsText>
                    </Flex>
                </Col>
                <Col span={8}>
                    <Flex align="center" gap={8}>
                        <CsText className="flex items-center gap-2" >5<CiStar size={25} /></CsText>
                        <Progress strokeColor="#005C78" showInfo={false} percent={(8 * 100) / Number(detailProduct?.ratings.length)} size="small" />
                        <CsText >8</CsText>
                    </Flex>
                    <Flex align="center" gap={8}>
                        <CsText className="flex items-center gap-2" >4<CiStar size={25} /></CsText>
                        <Progress strokeColor="#005C78" showInfo={false} percent={(3 * 100) / Number(detailProduct?.ratings.length)} size="small" />
                        <CsText >3</CsText>
                    </Flex>
                    <Flex align="center" gap={8}>
                        <CsText className="flex items-center gap-2" >3<CiStar size={25} /></CsText>
                        <Progress strokeColor="#005C78" showInfo={false} percent={0} size="small" />
                        <CsText >0</CsText>
                    </Flex>
                    <Flex align="center" gap={8}>
                        <CsText className="flex items-center gap-2" >2<CiStar size={25} /></CsText>
                        <Progress strokeColor="#005C78" showInfo={false} percent={0} size="small" />
                        <CsText >0</CsText>
                    </Flex>
                    <Flex align="center" gap={8}>
                        <CsText className="flex items-center gap-2" >1<CiStar size={25} /></CsText>
                        <Progress strokeColor="#005C78" showInfo={false} percent={0} size="small" />
                        <CsText >0</CsText>
                    </Flex>
                </Col>
                <Col className="items-end justify-center w-full flex" span={8}>
                    <Button onClick={() => handleReview("abc")} type="primary">Write Comment</Button>
                </Col>
            </Row>
            <List
                itemLayout="horizontal"
                dataSource={detailProduct?.ratings}
                renderItem={(item, index) => (
                    <List.Item>
                        <List.Item.Meta
                            avatar={
                                <Avatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`} />}
                            title={
                                <Flex justify="space-between" align="center">

                                    <CsText>{item.name}</CsText>
                                    <CsText size="12px" italic>{dayjs(item.createdAt).format('DD/MM/YYYY HH:mm')}</CsText>
                                </Flex>
                            }
                            description={
                                <Flex vertical gap={4}>

                                    <Rate allowHalf disabled className="text-[#E88D67] text-sm" defaultValue={item.star}></Rate>
                                    <CsText>{item.content}</CsText>
                                </Flex>
                            }

                        />
                    </List.Item>
                )}
            />
        </Flex>
    )
}

export default ProductTabReview