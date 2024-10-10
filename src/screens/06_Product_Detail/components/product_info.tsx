//node_modules
import { useState } from "react"
import { FaMinus, FaPlus } from "react-icons/fa6"
import { CiStar } from "react-icons/ci"
import { Button, Col, Flex, InputNumber, message, Tag, Typography } from "antd"
//components
//actions
//selector
//function
import { formatMoney } from "../../../utils"
//constants
//styled
import { CsText } from "../styled"
import { useHomeSelector } from "../../../stores/home/selector"

const { Paragraph } = Typography
const ProductInfo = () => {

    // -------------------------- VAR ---------------------------
    const { detailProduct } = useHomeSelector()

    const data = detailProduct
    // -------------------------- STATE -------------------------
    const [valueQuality, setValueQuality] = useState<number>(1)

    // -------------------------- REDUX -------------------------

    // -------------------------- FUNCTION ----------------------
    const onchangeQuality = (value: any) => {
        setValueQuality(value);
        if (value > Number(data?.stock)) {
            message.warning("Quantity must be less than stock")
            setValueQuality(Number(data?.stock))
        }
        if (value <= 0) {
            message.warning("Quantity must be greater than 0")
            setValueQuality(1)
        }

    }
    const handlePlus = (value: number) => {
        setValueQuality(value + 1)
    }
    const handleMinus = (value: number) => {
        setValueQuality(value - 1)
    }
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Col span={14}>
            <Flex gap={20} vertical className="mb-12">
                <Flex justify="space-between" align="center" >
                    <Flex gap={10} align="end">
                        <CsText size="18px">Price:</CsText>
                        <CsText className={`${data?.discountedPrice ? 'text-gray-300' : 'text-[#E88D67]'}`} delete={data?.discountedPrice ? true : false} size="22px">{formatMoney(data?.price)}đ</CsText>
                        {data?.discountedPrice
                            ?
                            <Flex align="center" gap={10}>
                                <CsText className="text-[#E88D67]" size="22px">{formatMoney(data.discountedPrice)}đ</CsText>
                                <Tag color="gold">-{data.discount}%</Tag>
                            </Flex>
                            : ""
                        }
                    </Flex>


                    <CsText className="flex items-center gap-2" size="22px">{data?.totalRatings} / 5<CiStar size={25} /></CsText>
                </Flex>
                <Paragraph ellipsis={{ rows: 5 }}>
                    <div className="font-sans text-justify" dangerouslySetInnerHTML={{ __html: data?.description as string }} />
                </Paragraph>
                <Flex gap={10} align="end">
                    <CsText size="18px">Brand:</CsText>
                    <CsText size="18px">{data?.brand}</CsText>
                </Flex>
                <Flex gap={10} align="end">
                    <CsText size="18px">Availability:</CsText>
                    <CsText size="18px">In stock ({formatMoney(data?.stock)})</CsText>
                </Flex>
                <Flex gap={10} align="center">
                    <CsText size="18px">Quality:</CsText>
                    <Flex align="center" gap={8}>
                        <Button disabled={valueQuality >= Number(data?.stock)} onClick={() => handlePlus(valueQuality)} color="default" variant="text"><FaPlus /></Button>
                        <InputNumber<number>
                            onChange={onchangeQuality}
                            value={valueQuality}
                            readOnly={valueQuality >= Number(data?.stock) || valueQuality === 0}
                            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                            parser={(value) => value?.replace(/\$\s?|(,*)/g, '') as unknown as number}

                        />
                        {/* <InputNumber
                            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                            parser={(value) => value?.replace(/\$\s?|(,*)/g, '') as unknown as number}
                        ></InputNumber> */}
                        <Button disabled={valueQuality === 0} onClick={() => handleMinus(valueQuality)} color="default" variant="text"><FaMinus /></Button>
                    </Flex>
                </Flex>
            </Flex>
            <Flex gap={16}>
                <Button size="large" className="w-full" type="primary">Buy now</Button>
                <Button size="large" className="w-full" type="default">Add to card</Button>
            </Flex>
        </Col>
    )
}

export default ProductInfo