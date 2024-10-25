//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Button, Divider, Flex, Image, message, Table, TableProps } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { CsText } from "../../constants/styled";
import { AppointmentType, ServiceType } from "../../stores/home/type";
import dayjs from "dayjs";
import { convertMinutesToHours, formatMoney } from "../../utils";
import { URL } from "../../constants/menu/url_menu";
import { clientApi } from "../../apis/home";

const ServiceSummaryScreen = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    // -------------------------- STATE -------------------------
    const { state } = useLocation();
    const { result } = state || {};
    const data:AppointmentType = result;
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleBackHome = () => {
        navigate(URL.home)
    }
    const handleCancel = async (appointmentId: string) => {
        try {
            const result = await clientApi.delete_appointment(appointmentId)
            if (result) {
                message.success('You have successfully canceled the appointment',1)
                
            }
            
        } catch (error) {
            console.log('error: ', error);
            const messageErr = (error as any).response.data.message;
            message.open({
                type: 'error',
                content: `${messageErr}`,
                
            })
            if (!messageErr) {
                message.error({
                    content: `Server error, please try again in a few minutes`,
                    duration: 1.2
                })
            }

        }
        
    }
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    const columns: TableProps<ServiceType>['columns'] = [
        {
          title: <CsText size="14px" style={{display:'flex', justifyContent:'center', }}>Image</CsText>,
          dataIndex: 'images',
          key: 'images',
          render: (img) => <Image className="rounded-md" width={80} height={80} src={img[0]}/>,
        },
        {
          title: <CsText size="14px" style={{display:'flex', justifyContent:'center', }}>Name</CsText>,
          dataIndex: 'name',
          key: 'name',
        },
        {
          title: <CsText size="14px" style={{display:'flex', justifyContent:'center', }}>Duration (minutes)</CsText>,
          dataIndex: 'duration',
          key: 'duration',
          render: (dru) => <CsText style={{display:'flex', justifyContent:'center', }}>{dru}</CsText>,
        },
        {
          title: <CsText size="14px"  style={{display:'flex', justifyContent:'center', }}>Price (vnđ)</CsText>,
          dataIndex: 'price',
          key: 'price',
          render: (pri) => <CsText  style={{display:'flex', justifyContent:'end', alignItems:'end'}}>{formatMoney(pri)}đ</CsText>,
        },
        
      ];
    // -------------------------- MAIN --------------------------
    return (
        <Flex vertical justify="center" align="center">
             <Divider style={{ borderColor: '#005C78' }} orientation="left">
            <CsText style={{ textTransform: 'uppercase', color: '#005C78'}} size="28px">Booking success</CsText>
            </Divider>
            <Flex vertical className="w-[580px] p-4 rounded-md border shadow-3xl mb-10" >
                <CsText>Items service</CsText>
                <Table className="bg-transparent" scroll={{y: 200}} pagination={false} columns={columns} dataSource={data.services} />
                <Divider>
                    <CsText>Detail order service</CsText>
                </Divider>
                <Flex vertical gap={10}>
                    <Flex className="w-full" justify="space-between" align="center">
                        <CsText>Customer name:</CsText>
                        <CsText>{data?.user.username}</CsText>
                    </Flex>
                    <Flex className="w-full" justify="space-between" align="center">
                        <CsText>Phone number:</CsText>
                        <CsText>{data?.user?.phone}</CsText>
                    </Flex>
                    <Flex className="w-full" justify="space-between" align="center">
                        <CsText>Appointment date:</CsText>
                        <CsText>{dayjs(data?.startDate).format('DD/MM/YYYY, HH:mm:ss')}</CsText>
                    </Flex>
                    <Flex className="w-full" justify="space-between" align="center">
                        <CsText>Stylish:</CsText>
                        <Flex gap={10} align="end">
                            <CsText>{data?.barber.username}</CsText>
                            <Image className="rounded-md" width={40} height={40} src={data?.barber.avatar}/>
                        </Flex>
                    </Flex>
                    <Flex className="w-full" justify="space-between" align="center">
                        <CsText>Total money:</CsText>
                        <CsText>{formatMoney(data?.price)}đ</CsText>
                    </Flex>
                    <Flex className="w-full" justify="space-between" align="center">
                        <CsText>Estimated time:</CsText>
                        <CsText>{convertMinutesToHours(data?.duration)}</CsText>
                    </Flex>
                    <Flex gap={25} className="w-full" justify="space-between" align="center">
                        <Button className="w-full" onClick={() => handleCancel(data?._id as string)}>
                        Cancel the booking</Button>
                        <Button className="w-full" type="primary" onClick={handleBackHome}>Back home</Button>
                    </Flex>
                </Flex>
           
            </Flex>
        </Flex>
    )
}

export default ServiceSummaryScreen