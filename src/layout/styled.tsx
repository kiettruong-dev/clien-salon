import { Row, Typography } from "antd";
import styled from "styled-components";

const { Text } = Typography
export const Container = styled.div <{ width: number }>`
    
    width: ${({ width }) => `calc(100vw - ${width}px)`};
    height: auto;
    min-height: 100vh;
    @media screen and (max-width: 1025px) {
        width: 100vw;
    }
    @media screen and (max-width: 769px) {
        width: 100vw;
    }
`
export const ContainerHeard = styled(Row)`
   justify-content: space-between;
   height: 100%;
   padding: 0 108px;
   align-items: center;

    @media screen and (max-width: 1025px) {
        width: 100vw;
        padding: 0 20px;
    }
    @media screen and (max-width: 769px) {
        width: 100vw;
        padding: 0 10px;
    }
`
export const ContainerFooter = styled(Row)`
   justify-content: space-between;
   height: 100%;
   padding: 30px 108px;

    @media screen and (max-width: 1025px) {
        width: 100vw;
        padding: 30px 20px;
    }
    @media screen and (max-width: 769px) {
        width: 100vw;
        padding: 30px 10px;
    }
`
export const ContainerBody = styled.div`
    width: 100%;
    padding: 20px 32px 0;

    @media screen and (max-width: 1025px) {
        width: 100%;
        padding: 0 20px;
    }
    @media screen and (max-width: 769px) {
        width: 100%;
        padding: 0 10px;
    }
   
`

export const CsLogo = styled.div`
    width: 300px;
    height: 50px;

    @media screen and (max-width: 768px) {
        width: 200px;
        height: 100%;

    }
    @media screen and (max-width: 426px) {
        width: 150px;
        height: 100%;

    }
    @media screen and (max-width: 375px) {
        width: 100px;
        height: 100%;

    }
`
export const CsText = styled(Text) <{ size?: string, weight?: number }>`
    font-size: ${({ size }) => size ?? "16px"};
    font-weight: ${({ weight }) => weight ?? 0};
    font-family: sans-serif;
`