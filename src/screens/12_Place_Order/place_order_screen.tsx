//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Button, Col, Divider, Flex, Form, Image, Input, message, Row, Select, Tag, Typography } from "antd"
import { useEffect, useState } from "react";
import { clientApi } from "../../apis/home";
import { CsText } from "../../constants/styled";
import { formatMoney } from "../../utils";
import { useLocation, useNavigate } from "react-router-dom";
import { get_card_product } from "../../stores/home/actions";
import { useAppDispatch } from "../../stores";
const { Text } = Typography
type FieldType = {
    name?: string;
    phone?: string;
    address?: string;
    commune?: string;
    district?: string;
    city?: string;
};
const PlaceOrderScreen = () => {

    // -------------------------- VAR ---------------------------
    const { state } = useLocation()
    console.log('state: ', state);
    const navigate = useNavigate()
    const [form] = Form.useForm()
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    const [dataCitySelect, setDataCitySelect] = useState<any[]>([])
    const [dataDistrictSelect, setDataDistrictSelect] = useState<any[]>([])
    const [dataWardSelect, setDataWardSelect] = useState<any[]>([])
    const [city, setCity] = useState<number>()
    const [district, setDistrict] = useState<number>()
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [_, setWard] = useState<number>()

    const [valueCity, setValueCity] = useState("")
    const [valueDist, setValueDist] = useState("")
    const [valueWard, setValueWard] = useState("")
    const [valueAddress, setValueAddress] = useState("")
    const [valueName, setValueName] = useState("")
    const [valuePhone, setValuePhone] = useState("")
    const [res, setRes] = useState(false)
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleSubmit = () => {
        if (valueName && valuePhone && valueCity && valueDist && valueWard && valueAddress) {
            setRes(true)
        }

    }
    const handleChangeCity = (value: number, data: any) => {
        setValueCity(data.label);
        setCity(value)
    };
    const handleChangeDistrict = (value: number, data: any) => {
        setValueDist(data.label);
        setDistrict(value)
    };
    const handleChangeWard = (value: number, data: any) => {
        setValueWard(data.label);
        setWard(value)
    };
    const handleChangeAddress = (e: any) => {
        setValueAddress(e.target.value);
    };
    const handleChangeName = (e: any) => {
        setValueName(e.target.value);
    };
    const handleChangePhone = (e: any) => {
        setValuePhone(e.target.value);
    };

    const handleGetCity = async () => {
        const response = await clientApi.get_city()
        const cities = response.data.map((e: any) => ({
            value: e.ProvinceID,
            label: e.ProvinceName,
        }))
        setDataCitySelect(cities)
    }
    const handleGetDistrict = async (district: number) => {
        const response = await clientApi.get_district(district)
        const districtData = response.data.map((e: any) => ({
            value: e.DistrictID,
            label: e.DistrictName,
        }))
        setDataDistrictSelect(districtData)
    }
    const handleGetWard = async (district: number) => {
        const response = await clientApi.get_ward(district)
        const wardData = response.data.map((e: any) => ({
            value: e.WardCode,
            label: e.WardName,
        }))
        setDataWardSelect(wardData)
    }
    const handlePlaceOrder = async () => {
        if (res !== true) {
            message.warning("Please fill information")
        } else {

            const result = await clientApi.place_order(state.products, valueName, valuePhone, valueCity, valueDist, valueWard, valueAddress, state.totalPrice, state.feeShip)
            if (result) {
                navigate(`/payment/${result._id}`)
                dispatch(get_card_product())

            }
            console.log('result: ', result);
        }
    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        handleGetCity()
    }, [])
    useEffect(() => {
        handleGetDistrict(Number(city))
    }, [city])
    useEffect(() => {
        handleGetWard(Number(district))
    }, [district])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <div>
            <Divider style={{ borderColor: '#005C78' }} orientation="left">
                <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '28px' }}>Place Order</Text>
            </Divider>
            <Row gutter={[24, 24]}>
                <Col className="mb-10" span={17}>

                    <Flex vertical className="w-full bg-white p-4 rounded-md shadow-md">
                        {res === true ?
                            <Flex vertical gap={8}>
                                <Flex justify="end"><Button onClick={() => setRes(false)} className="w-10">Edit</Button></Flex>
                                <CsText>
                                    Contact: {valueName} | {valuePhone}
                                </CsText>
                                <CsText>
                                    Address: {valueAddress}, {valueWard}, {valueDist}, {valueCity}
                                </CsText>

                            </Flex>
                            :
                            <Form
                                layout='vertical'
                                variant="filled"
                                style={{ width: '100%' }}
                                form={form}
                            >
                                <Row gutter={[24, 6]}>
                                    <Col span={12}>

                                        <Form.Item<FieldType>
                                            label="Your name"
                                            name="name"
                                            style={{ width: '100%' }}
                                            rules={[{ required: true, message: 'Please input!' }]}>

                                            <Input onChange={handleChangeName} variant="outlined" size="large" placeholder='Your name' />
                                        </Form.Item>

                                    </Col>
                                    <Col span={12}>
                                        <Form.Item
                                            label="Your phone number"
                                            name="phone"
                                            style={{ width: '100%' }}
                                            rules={[
                                                { required: true, message: 'Please input!' },
                                                { pattern: /^0\d{9}$/, message: 'Please enter a valid 10-digit phone number' }
                                            ]}
                                        >
                                            <Input
                                                onChange={handleChangePhone}
                                                placeholder="Phone number"
                                                style={{ width: '100%' }}
                                                maxLength={10}
                                                variant="outlined" size="large"
                                                onKeyPress={(event) => {
                                                    if (!/[0-9]/.test(event.key)) {
                                                        event.preventDefault();
                                                    }
                                                }}
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col span={12}>
                                        <Form.Item<FieldType>
                                            label="City"
                                            name="city"
                                            style={{ width: '100%' }}
                                            rules={[{ required: true, message: 'Please input!' }]}>
                                            <Select
                                                showSearch
                                                variant="outlined" size="large"
                                                onChange={handleChangeCity}
                                                placeholder="Select a city"
                                                filterOption={(input, option) =>
                                                    (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                                                }
                                                options={dataCitySelect}
                                            />
                                        </Form.Item>

                                    </Col>
                                    <Col span={12}>
                                        <Form.Item<FieldType>
                                            label="District"
                                            name="district"
                                            style={{ width: '100%' }}
                                            rules={[{ required: true, message: 'Please input!' }]}>
                                            <Select
                                                showSearch
                                                variant="outlined" size="large"
                                                onChange={handleChangeDistrict}
                                                placeholder="Select a district"
                                                filterOption={(input, option) =>
                                                    (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                                                }
                                                options={dataDistrictSelect}
                                            />
                                        </Form.Item>

                                    </Col>
                                    <Col span={12}>
                                        <Form.Item<FieldType>
                                            label="Commune"
                                            name="commune"
                                            style={{ width: '100%' }}
                                            rules={[{ required: true, message: 'Please input!' }]}>
                                            <Select
                                                variant="outlined" size="large"
                                                showSearch
                                                onChange={handleChangeWard}
                                                placeholder="Select a commune"
                                                filterOption={(input, option) =>
                                                    (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                                                }
                                                options={dataWardSelect}
                                            />
                                        </Form.Item>

                                    </Col>
                                    <Col span={12}>
                                        <Form.Item<FieldType>
                                            label="Address"
                                            name="address"
                                            style={{ width: '100%' }}
                                            rules={[{ required: true, message: 'Please input!' }]}>
                                            <Input onChange={handleChangeAddress} variant="outlined" size="large" placeholder='House no / building / street' />
                                        </Form.Item>
                                    </Col>
                                    <Col span={24}>
                                        <Form.Item>
                                            <Button htmlType="submit" onClick={handleSubmit} className="w-full">Save</Button>
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </Form>
                        }
                        <Divider></Divider>
                        {state.products.map((e: any) =>

                            <>
                                <Flex gap={20}>
                                    <Image className="rounded-md" width={80} height={80} src={e.product?.images[0]}></Image>
                                    <Flex justify="space-between" className="w-full" align="center">
                                        <Flex vertical>
                                            <CsText size="20px">{e.product?.name}</CsText>
                                            <Flex gap={5}>
                                                <CsText >Brand:</CsText>
                                                <CsText>{e.product?.brand}</CsText>
                                            </Flex>
                                        </Flex>
                                        <Flex gap={5}>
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
                                    </Flex>
                                </Flex>
                                <Divider className="border border-[#005C78]" />
                            </>
                        )}
                    </Flex>
                </Col>
                <Col span={6}>
                    <Flex className="shadow-3xl rounded-md p-4 bg-white" vertical>
                        <CsText size="24px" className="text-center">Order Summary</CsText>
                        <Divider />
                        <Flex vertical justify="space-between" align="start" gap={10} className="w-full">
                            <Flex justify="space-between" className="w-full">
                                <CsText>{state?.totalItem} items: </CsText>
                                <CsText style={{ color: '#005C78' }} size="18px">
                                    {formatMoney(state?.calculatorPrice)}đ
                                </CsText>
                            </Flex>
                            <Flex justify="space-between" className="w-full">
                                <CsText>Shipping fee: </CsText>
                                <CsText style={{ color: '#005C78' }} size="18px">
                                    {formatMoney(state?.feeShip)}đ
                                </CsText>
                            </Flex>
                            <Divider style={{ margin: '10px 0' }} />
                            <Flex justify="space-between" className="w-full">
                                <CsText>Total: </CsText>
                                <CsText style={{ color: '#E88D67' }} size="18px">
                                    {formatMoney(state?.totalPrice)}đ
                                </CsText>
                            </Flex>
                        </Flex>
                        <Divider />
                        <Button onClick={handlePlaceOrder} size="large" type="primary">Place Order</Button>
                    </Flex>
                </Col>
            </Row>
        </div>
    )
}

export default PlaceOrderScreen