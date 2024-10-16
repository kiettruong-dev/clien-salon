//node_modules
import { Button, Carousel, Divider, Flex, Image, Rate } from "antd"
import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
//components
import { CustomArrow } from "../../components/custom_arrow"
import BookingServiceAppointment from "./components/booking_service_appointment"
//actions
//selector
import { useAppDispatch } from "../../stores"
import { get_barber_skill } from "../../stores/home/actions"
import { useHomeSelector } from "../../stores/home/selector"
//function
import { formatMoney } from "../../utils"
//constants
import { CsText } from "../../constants/styled"
import { clientApi } from "../../apis/home"
import dayjs from "dayjs"
//styled

const BookingServiceScreen = () => {

    // -------------------------- VAR ---------------------------
    const { state } = useLocation();
    const { service = [], price = 0, serviceDuration = 0, typeService = '' } = state || {};
    console.log('typeService: ', typeService);
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    const [barberChoose, setBarberChoose] = useState<string | null>(null)
    // -------------------------- REDUX -------------------------
    const { barberSkill, appointment } = useHomeSelector()
    // -------------------------- FUNCTION ----------------------
    const handleBooking = async () => {
        const result = await clientApi.appointment_create({
            service: service?.map((e: any) => e.serviceId),
            barber: barberChoose,
            serviceDuration: 120,
            price: price,
            time: appointment,
            date: dayjs(new Date()).format('YYYY-MM-DD')

        })
        console.log('result: ', result);
    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(get_barber_skill({ typeService: typeService }))
    }, [dispatch, typeService])
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Flex vertical className="shadow-3xl p-4 mb-4 rounded-md mx-[200px]">
            <Flex vertical gap={15}>
                <CsText size="22px">Choose service</CsText>
                <Flex gap={8} >
                    {service.map((e: any) => (
                        <Flex gap={8} className="w-[200px] shadow-3xl rounded-md p-4" vertical key={e?.id}>
                            <CsText>{e?.name}</CsText>
                            <Flex justify="space-between">
                                <CsText>{e?.duration} minutes</CsText>
                                <CsText>{formatMoney(e?.price)}đ</CsText>
                            </Flex>
                        </Flex>
                    ))}
                </Flex>
                <Flex justify="end" align="end" gap={18} className="w-full">
                    <Flex vertical>
                        <CsText>Total money: </CsText>
                        <CsText>Total duration: </CsText>
                    </Flex>
                    <Flex vertical align="end">
                        <CsText style={{ color: '#E88D67' }} weight={600} size="18px">
                            {formatMoney(price)}đ
                        </CsText>
                        <CsText style={{ color: '#E88D67' }} weight={600} size="18px">
                            {serviceDuration} m
                        </CsText>
                    </Flex>

                </Flex>
            </Flex>
            <Divider />
            <Flex vertical gap={15}>
                <CsText size="22px">Choose barber</CsText>
                <Carousel
                    autoplay
                    infinite={true}
                    autoplaySpeed={5000}
                    arrows={true}
                    dots={false}
                    slidesToShow={3}
                    slidesToScroll={1}
                    prevArrow={<CustomArrow type="pre" />}
                    nextArrow={<CustomArrow type="next" />}
                    responsive={[
                        {
                            breakpoint: 1024,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 3,
                                infinite: true,

                            }
                        },
                        {
                            breakpoint: 768,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 2,
                                initialSlide: 2
                            }
                        },
                        {
                            breakpoint: 480,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1
                            }
                        }
                    ]}
                >
                    {barberSkill.map((e) =>
                        <div className="justify-center !flex items-center p-2" onClick={() => setBarberChoose(e._id)}>
                            <Flex justify="center" align="start" gap={8} className="shadow-3xl w-fit rounded-lg px-4 pt-2 ">
                                <div className="w-20 h-20">
                                    <Image className="rounded-md" preview={false} src={e.avatar} />
                                </div>
                                <Flex vertical >
                                    <CsText className="text-[#005C78]" size="16px">{e.username}</CsText>
                                    <Rate disabled defaultValue={e.ratings} style={{ textAlign: 'center', color: '#E88D67', fontSize: '16px' }}></Rate>
                                </Flex>
                            </Flex>
                        </div>
                    )}
                </Carousel>

            </Flex>
            <Divider />
            <BookingServiceAppointment />
            <Divider />
            <Button onClick={handleBooking} size="large" type="primary">Confirm the appointment</Button>


        </Flex>
    )
}

export default BookingServiceScreen