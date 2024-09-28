import styled from "styled-components";

export const ContainerBanner = styled.div`
    width: 100%;
    height: 385px;
    border-radius: 10px;
    @media screen and (max-width: 768px) {
        height: 370px;
    }
    @media screen and (max-width: 426px) {
        height: 150px;
    }
`