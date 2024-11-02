//node_modules
import { useEffect, useState } from "react";
import { Flex, Tabs, TabsProps } from "antd";
import { AiOutlineUser } from "react-icons/ai";
import { BiCut } from "react-icons/bi";
import { TbLayoutDashboard } from "react-icons/tb";
import { IoCalendarOutline, IoDocumentTextOutline } from "react-icons/io5";
//components
import ManagerProfile from "./components/manager_profile";
import ManagerDashboard from "./components/manager_dashboard";
import ManagerOrder from "./components/manager_order";
import ManagerHistoryCut from "./components/manager_history_cut";
import ManagerAppointment from "./components/manager_appointment";
//actions
//selector
import { useAppDispatch } from "../../stores";
import ManagerHistoryCutDetail from "./dialog/manager_history_cut_detail";
import { setManagerAccKey } from "../../stores/global/slice";
import ManagerOrderDetail from "./dialog/manager_order_detail";
//function
//constants
//styled



const ManagerScreen = () => {



    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()

    // -------------------------- STATE -------------------------
    const [keyManager, setKeyManager] = useState(1)
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    const onChange = (key: string) => {
        setKeyManager(parseInt(key));
    };
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        dispatch(setManagerAccKey(keyManager))
    }, [keyManager, dispatch])
    // -------------------------- RENDER ------------------------ 
    const items: TabsProps['items'] = [
        {
            key: '1',
            label: (
                <Flex align="center" gap={8}>
                    <AiOutlineUser size={20} />
                    Profile account
                </Flex>
            ),
            children: <ManagerProfile />,

        },
        {
            key: '2',
            label: (
                <Flex align="center" gap={8}>
                    <TbLayoutDashboard size={20} />
                    Dashboard
                </Flex>
            ),
            children: <ManagerDashboard />,
        },
        {
            key: '3',
            label: (
                <Flex align="center" gap={8}>
                    <IoDocumentTextOutline size={20} />
                    Orders
                </Flex>
            ),
            children: <ManagerOrder />,
        },
        {
            key: '4',
            label: (
                <Flex align="center" gap={8}>
                    <BiCut size={20} />
                    History cut
                </Flex>
            ),
            children: <ManagerHistoryCut />,
        },
        {
            key: '5',
            label: (
                <Flex align="center" gap={8}>
                    <IoCalendarOutline size={20} />
                    Appointment
                </Flex>
            ),
            children: <ManagerAppointment />,
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <div className=" pt-10">
            <Tabs tabPosition={"left"} defaultActiveKey="1" items={items} onChange={onChange} />
            <ManagerHistoryCutDetail />
            <ManagerOrderDetail/>
        </div>
    )
}

export default ManagerScreen