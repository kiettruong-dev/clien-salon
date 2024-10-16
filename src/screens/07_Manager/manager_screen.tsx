//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Flex, Tabs, TabsProps } from "antd";
import { AiOutlineUser } from "react-icons/ai";
import { LiaCutSolid } from "react-icons/lia";
import { TbLayoutDashboard } from "react-icons/tb";
import { IoDocumentTextOutline } from "react-icons/io5";
import ManagerProfile from "./components/manager_profile";
import ManagerDashboard from "./components/manager_dashboard";
import ManagerOrder from "./components/manager_order";
import ManagerHistoryCut from "./components/manager_history_cut";

const ManagerScreen = () => {



    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    const onChange = (key: string) => {
        console.log(key);
    };
    // -------------------------- EFFECT ------------------------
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
                    <LiaCutSolid size={20} />
                    History cut
                </Flex>
            ),
            children: <ManagerHistoryCut />,
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <div className=" pt-10">
            <Tabs tabPosition={"left"} defaultActiveKey="1" items={items} onChange={onChange} />
        </div>
    )
}

export default ManagerScreen