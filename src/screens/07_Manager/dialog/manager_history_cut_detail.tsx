//node_modules
import { Avatar, Button, Divider, Flex, message, Modal, Rate, Tag } from "antd"
//components
//actions
//selector
import { useAppDispatch } from "../../../stores"

import { useHomeSelector } from "../../../stores/home/selector"
import { setDialogDetailHistoryCut } from "../../../stores/home/slice"
import { CsText } from "../../../constants/styled"
import { useEffect, useState } from "react"
import { get_detail_history_cut } from "../../../stores/home/actions"
import dayjs from "dayjs"
import { formatMoney } from "../../../utils"
import { StatusHistoryCut } from "../../../constants"
import { clientApi } from "../../../apis/home"
//function
//constants
//styled



const ManagerHistoryCutDetail = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    const [rateService, setRateService] = useState(0)
    const [rateBarber, setRateBarber] = useState(0)
    // -------------------------- REDUX -------------------------
    const { dialogDetailHistoryCut, detailHistoryCut: data } = useHomeSelector()
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        dispatch(setDialogDetailHistoryCut(null))
    }
    const handleChangeService = (e: number) => {
        setRateService(e);

    }
    const handleChangeBarber = (e: number) => {
        setRateBarber(e);

    }
    const handleRateService = async (serviceId: string) => {
        const res = await clientApi.add_rate_service(serviceId, rateService)
        if (res) {
            message.success("Rate success")
        }
    }
    const handleRateBarber = async (barberId: string) => {
        const res = await clientApi.add_rate_barber(barberId, rateBarber)
        if (res) {
            message.success("Rate barber success")
        }
    }

    // -------------------------- EFFECT ------------------------

    useEffect(() => {
        dispatch(get_detail_history_cut({ historyId: dialogDetailHistoryCut }))
    }, [dialogDetailHistoryCut, dispatch])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(dialogDetailHistoryCut)}
            onCancel={handleClose}
            footer={null}
            width={580}
        >
            <Flex vertical justify="center" align="center">
                <CsText size="24px" style={{ textAlign: 'center', margin: '10px 0' }}>History Cut Detail</CsText>
                <Flex className="w-full" justify="space-between">
                    <Flex align="center" gap={8}>
                        <CsText>Order No:</CsText>
                        <CsText copyable>{data?._id}</CsText>
                    </Flex>
                    <Flex align="center" gap={8}>
                        <CsText size="14px" style={{ fontStyle: 'italic' }}>Date:</CsText>
                        <CsText size="14px" style={{ fontStyle: 'italic' }}>{dayjs(data?.createdAt).format('DD/MM/YYYY, HH:mm:ss')}</CsText>
                    </Flex>
                </Flex>
                <Divider />
                <Flex className="w-full" justify="space-between">
                    <Flex className="w-full" vertical align="start" gap={8}>
                        <CsText>Services:</CsText>
                        {
                            data?.services?.map((e) =>

                                <Flex className="w-full" justify="space-between" >
                                    <Flex vertical>
                                        <CsText>{e.name}</CsText>
                                    </Flex>
                                    <Flex vertical align="end" >
                                        <CsText>{formatMoney(e.price)} VNĐ</CsText>
                                        <Flex className="w-full" justify="space-between">
                                            <Flex align="center" gap={10}>
                                                {data?.status !== StatusHistoryCut.CANCELED &&
                                                    <>
                                                        <Rate allowHalf onChange={handleChangeService}></Rate>
                                                        <Button onClick={() => handleRateService(e._id)} type="link" size="small">Send</Button>
                                                    </>
                                                }
                                            </Flex>
                                        </Flex>
                                    </Flex>
                                </Flex>

                            )
                        }
                    </Flex>
                </Flex>
                <Divider />
                <Flex vertical gap={15} className="w-full">
                    <Flex className="w-full" justify="space-between">
                        <CsText>Barber:</CsText>
                        <Flex vertical align="end" gap={10}>
                            {data?.barber &&
                                <Flex align="center" gap={8}>
                                    <CsText>{data?.barber.username}</CsText>
                                    <Avatar size={"default"} src={data?.barber.avatar}></Avatar>
                                </Flex>
                            }
                        </Flex>
                    </Flex>
                    {data?.status !== StatusHistoryCut.CANCELED &&
                        <Flex className="w-full" justify="space-between">
                            <CsText>Rating for barber</CsText>
                            <Flex align="center" gap={10}>
                                <Rate onChange={handleChangeBarber} allowHalf></Rate>
                                <Button onClick={() => handleRateBarber(data?.barber._id as string)} type="link" size="small">Send</Button>
                            </Flex>
                        </Flex>
                    }
                </Flex>


                <Divider />
                <Flex vertical className="w-full" gap={10}>
                    <Flex justify="space-between" align="center">
                        <CsText>Status</CsText>
                        {data?.status && <Tag
                            style={{ margin: 0 }}
                            color={data?.status === StatusHistoryCut.COMPLETED ? 'green' : 'red'}
                        >
                            {data?.status.toUpperCase()}
                        </Tag>}
                    </Flex>
                    {
                        data?.reason &&
                        <Flex justify="space-between" align="center">
                            <CsText>Reason</CsText>
                            <CsText>{data?.reason}</CsText>
                        </Flex>
                    }
                    <Flex justify="space-between" align="center">
                        <CsText>Total money:</CsText>
                        <CsText>{formatMoney(data?.price)} VNĐ</CsText>
                    </Flex>


                </Flex>
            </Flex>
            <Divider />




        </Modal>
    )
}

export default ManagerHistoryCutDetail