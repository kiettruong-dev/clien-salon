//node_modules
import { Outlet } from 'react-router-dom';
//components
//actions
//selector
//function
//constants
import { LAYOUT_WIDTH } from '../constants';
//styled
import { Container, ContainerBody } from './styled';

const LayoutUnSlider = () => {

    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Container width={LAYOUT_WIDTH}>
            <ContainerBody>
                <Outlet></Outlet>
            </ContainerBody>
        </Container>
    )
}

export default LayoutUnSlider