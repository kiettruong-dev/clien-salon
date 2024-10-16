//node_modules
import { LiaCutSolid } from "react-icons/lia"
import { TbCoinMonero } from "react-icons/tb"
import { IoDocumentTextOutline } from "react-icons/io5"
import { Col, Flex, Row, Space, Tabs, TabsProps } from "antd"
//components
import ManagerDashboardOrderRecent from "./components/manager_dashboard_order_recent"
//actions
//selector
//function
//constants
//styled
import { CsText } from "../../../layout/styled"
import ManagerDashboardRecentCut from "./components/manager_dashboard_recent_cut"



const ManagerDashboard = () => {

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
                    <IoDocumentTextOutline size={20} />
                    Recent Orders
                </Flex>
            ),
            children: <ManagerDashboardOrderRecent />
        },
        {
            key: '2',
            label: (
                <Flex align="center" gap={8}>
                    <LiaCutSolid size={20} />
                    Recent history cut
                </Flex>
            ),
            children: <ManagerDashboardRecentCut />,
        },
    ];

    // -------------------------- MAIN --------------------------
    return (
        <Flex vertical gap={20} className="w-full ">
            <Row gutter={[24, 24]}>
                <Col span={8}>
                    <div className="shadow-3xl w-full rounded-md p-4 bg-white">
                        <Flex justify="space-between" align="center">
                            <Flex align="center" justify="center" className="p-7 bg-[#ecb097] rounded-full w-7 h-7 ">
                                <Space>
                                    <IoDocumentTextOutline size={30} />
                                </Space>
                            </Flex>
                            <Flex vertical justify="end" align="end">
                                <CsText style={{ color: '#8f8f8f' }} size="18px" weight={500}>Orders</CsText>
                                <CsText style={{ color: '#005C78' }} size="24px" weight={550}>30</CsText>
                            </Flex>
                        </Flex>
                    </div>
                </Col>
                <Col span={8}>
                    <div className="shadow-3xl w-full rounded-md p-4 bg-white">
                        <Flex justify="space-between" align="center">
                            <Flex align="center" justify="center" className="p-7 bg-[#ecb097] rounded-full w-7 h-7 ">
                                <Space>
                                    <LiaCutSolid size={30} />
                                </Space>
                            </Flex>
                            <Flex vertical justify="end" align="end">
                                <CsText style={{ color: '#8f8f8f' }} size="18px" weight={500}>History cut</CsText>
                                <CsText style={{ color: '#005C78' }} size="24px" weight={550}>30</CsText>
                            </Flex>
                        </Flex>
                    </div>
                </Col>
                <Col span={8}>
                    <div className="shadow-3xl w-full rounded-md p-4 bg-white">
                        <Flex justify="space-between" align="center">
                            <Flex align="center" justify="center" className="p-7 bg-[#ecb097] rounded-full w-7 h-7 ">
                                <Space>
                                    <TbCoinMonero size={30} />
                                </Space>
                            </Flex>
                            <Flex vertical justify="end" align="end">
                                <CsText style={{ color: '#8f8f8f' }} size="18px" weight={500}>Points</CsText>
                                <CsText style={{ color: '#005C78' }} size="24px" weight={550}>30</CsText>
                            </Flex>
                        </Flex>
                    </div>
                </Col>
            </Row>

            <Tabs className="shadow-3xl rounded-md px-5 pb-5 bg-white" defaultActiveKey="1" items={items} onChange={onChange} />

        </Flex>
    )
}

export default ManagerDashboard