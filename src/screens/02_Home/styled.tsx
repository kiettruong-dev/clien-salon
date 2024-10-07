import styled from "styled-components";
import { Typography } from "antd";
const { Text } = Typography

export const ContainerBanner = styled.div`
    width: 100%;
    height: 450px;
    @media screen and (max-width: 768px) {
        height: 370px;
    }
    @media screen and (max-width: 426px) {
        height: 150px;
    }
`


export const CsText = styled(Text) <{ size?: string, weight?: number }>`
    font-size: ${({ size }) => size ?? "16px"};
    font-weight: ${({ weight }) => weight ?? 0};
    font-family: sans-serif;
`