import { Typography } from "antd";
import styled from "styled-components";


const { Text } = Typography
export const CsText = styled(Text) <{ size?: string, weight?: number }>`
    font-size: ${({ size }) => size ?? "16px"};
    font-weight: ${({ weight }) => weight ?? 0};
    font-family: sans-serif;
`