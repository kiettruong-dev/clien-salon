import styled from "styled-components";

export const Container = styled.div <{ width: number }>`
    
    width: ${({ width }) => `calc(100vw - ${width}px)`};
    height: auto;
    min-height: 100vh;
    @media screen and (max-width: 768px) {
        width: 100vw;
    }
`
export const ContainerHeard = styled.div`
   display: flex;
   justify-content: space-between;
   height: 100%;
   padding: 0 108px;
   align-items: center;
   box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;

    @media screen and (max-width: 768px) {
        width: 100vw;
        padding: 10px 10px 0;


    }
`
export const ContainerBody = styled.div`
    width: 100%;
    padding: 10px 32px 0;

    @media screen and (max-width: 768px) {
        width: 100vw;
        padding: 10px 10px 0;


    }
`