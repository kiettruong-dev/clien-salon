import { useState } from 'react';
import { generateTimeSlots } from '../../../utils';
import { CsText } from '../../../constants/styled';
import { useLocation } from 'react-router-dom';
import { Col, Flex, message, Row, Space } from 'antd';
import { useAppDispatch } from '../../../stores';
import { setAppointment } from '../../../stores/home/slice';

const bookedSlots = [
    { startTime: "08:30", duration: 30 },
    { startTime: "11:00", duration: 60 }
]; // Lịch đặt trước của barber


const BookingServiceAppointment = () => {
    const { state } = useLocation();
    const dispatch = useAppDispatch()
    const { serviceDuration = 0 } = state || {};
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [timeSlots, setTimeSlots] = useState(generateTimeSlots(8 * 60, 20 * 60));

    const isSlotBooked = (slot) => {
        for (const booking of bookedSlots) {
            const { startTime, duration } = booking;
            const bookingStartIndex = timeSlots.indexOf(startTime);
            const slotsNeeded = Math.ceil(duration / 30);
            const bookedTimeSlots = timeSlots.slice(bookingStartIndex, bookingStartIndex + slotsNeeded);

            if (bookedTimeSlots.includes(slot)) {
                return true;
            }
        }
        return false;
    };

    const isSlotAvailable = (slot, duration) => {
        const slotIndex = timeSlots.indexOf(slot);
        const slotsNeeded = Math.ceil(duration / 30);
        const selectedSlots = timeSlots.slice(slotIndex, slotIndex + slotsNeeded);

        if (selectedSlots.length < slotsNeeded) return false;
        return selectedSlots.every((time) => !isSlotBooked(time));
    };

    const handleSlotSelect = (slot) => {
        if (!isSlotAvailable(slot, serviceDuration)) {
            message.warning("The time slot is either not available or has already been booked. Please select a different time slot.")
        } else {
            setSelectedSlot(slot);
            dispatch(setAppointment(slot))
        }
    };

    return (
        <Flex gap={15} vertical>
            <CsText size="22px">Choose appointment</CsText>
            <Flex align='center' justify='space-between' >
                <Flex align='center' gap={20}>
                    <CsText size='18px'>Note:</CsText>
                    <Flex align='end' gap={10}>
                        <div className='w-6 h-6 rounded-md shadow-3xl bg-[#E88D67]'></div>
                        <CsText size='14px'>Booked</CsText>
                    </Flex>
                    <Flex align='end' gap={10}>
                        <div className='w-6 h-6 rounded-md shadow-3xl bg-[#E4E0E1]'></div>
                        <CsText size='14px'>Unavailable</CsText>
                    </Flex>
                    <Flex align='end' gap={10}>
                        <div className='w-6 h-6 rounded-md shadow-3xl'></div>
                        <CsText size='14px'>Available</CsText>
                    </Flex>
                </Flex>
            </Flex>
            <Flex>
                <Row justify={'start'} gutter={[24, 24]}>
                    {timeSlots.map((slot) => {
                        const availableForService = isSlotAvailable(slot, serviceDuration);
                        const booked = isSlotBooked(slot);
                        return (
                            <Col span={4}>

                                <Space onClick={() => handleSlotSelect(slot)} className={` ${booked ? 'bg-[#E88D67]' : 'none'} ${!availableForService ? 'bg-[#E4E0E1]' : 'none'} ${selectedSlot === slot ? 'border border-[#E88D67]' : 'none'} cursor-pointer shadow-3xl w-full justify-center p-4 rounded-md`}>{slot}</Space>
                            </Col>
                        );
                    })}
                </Row>
            </Flex>
        </Flex>
    );
};

export default BookingServiceAppointment;
