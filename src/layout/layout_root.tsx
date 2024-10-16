//node_modules
import { Flex, Layout } from 'antd'
import { Content } from 'antd/es/layout/layout'
import BackTop from 'antd/es/float-button/BackTop';
import { Outlet } from 'react-router-dom';
import { IoIosArrowUp } from "react-icons/io";
//components
import HeaderPage from './components/header_page';
import FooterPage from './components/footer_page';
//actions
//selector
//function
//constants
//styled

const LayoutRoot = () => {

    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Layout >
            <Content className='w-full'>
                <Flex vertical style={{ width: '100%' }} align='center'>
                    <HeaderPage />
                    <Outlet></Outlet>
                </Flex>
                <FooterPage />
            </Content>
            <BackTop type="primary" icon={<IoIosArrowUp />} shape="circle" />
        </Layout>
    )
}

export default LayoutRoot