import { Flex, Layout } from 'antd'
import { Content, Footer } from 'antd/es/layout/layout'
import React from 'react'
import { Outlet } from 'react-router-dom';
import { LAYOUT_WIDTH } from '../constants';
import { Container, ContainerBody } from './styled';
import HeaderPage from './components/header_page';





const contentStyle: React.CSSProperties = {
    width: "100%"
};


const footerStyle: React.CSSProperties = {

};

const layoutStyle = {

};
const LayoutRoot = () => {
    return (
        <Layout style={layoutStyle}>
            <Content style={contentStyle}>
                <Flex vertical style={{ width: '100%' }} align='center'>
                    <HeaderPage />
                    <Container width={LAYOUT_WIDTH}>
                        <ContainerBody>
                            <Outlet></Outlet>
                        </ContainerBody>
                    </Container>
                </Flex>
                <Footer style={footerStyle}>Footer</Footer>
            </Content>
        </Layout>
    )
}

export default LayoutRoot