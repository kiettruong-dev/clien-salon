//node_modules
import { Flex, Layout } from 'antd'
import { Content } from 'antd/es/layout/layout'
import BackTop from 'antd/es/float-button/BackTop';
import { Outlet, useLocation } from 'react-router-dom';
import { IoIosArrowUp } from "react-icons/io";
//components
import HeaderPage from './components/header_page';
import SliderScreen from '../components/slider_screen';
import FooterPage from './components/footer_page';
//actions
//selector
//function
//constants
import { LAYOUT_WIDTH } from '../constants';
//styled
import { Container, ContainerBody } from './styled';







const LayoutRoot = () => {

    // -------------------------- VAR ---------------------------
    const { pathname } = useLocation()
    const isLoginPage = pathname.replace(/^\/+/, '');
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
                    {isLoginPage === "login" || isLoginPage === "register" ? <></> : <SliderScreen />}
                    <Container width={LAYOUT_WIDTH}>
                        <ContainerBody>
                            <Outlet></Outlet>
                        </ContainerBody>
                    </Container>
                </Flex>
                <FooterPage />
                {/* <Footer >
                    <Row>
                        <Col className='bg-white' span={8}>a</Col>
                        <Col className='bg-white items-center flex justify-center' span={8}>a</Col>
                        <Col className='bg-white flex items-end justify-end' span={8}>a</Col>
                    </Row>
                </Footer> */}
            </Content>
            <BackTop type="primary" icon={<IoIosArrowUp />} shape="circle" />
        </Layout>
    )
}

export default LayoutRoot