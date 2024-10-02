import { Flex, Layout } from 'antd'
import { Content } from 'antd/es/layout/layout'
import React from 'react'
import { Outlet } from 'react-router-dom';
import { LAYOUT_WIDTH } from '../constants';
import { Container, ContainerBody } from './styled';
import HeaderPage from './components/header_page';
import SliderScreen from '../components/slider_screen';
import { IoIosArrowUp } from "react-icons/io";
import BackTop from 'antd/es/float-button/BackTop';
import FooterPage from './components/footer_page';







const LayoutRoot = () => {
    return (
        <Layout >
            <Content className='w-full'>
                <Flex vertical style={{ width: '100%' }} align='center'>
                    <HeaderPage />
                    <SliderScreen />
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