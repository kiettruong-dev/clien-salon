//node_modules
import { Outlet } from 'react-router-dom';
//components
import SliderScreen from '../components/slider_screen';
//actions
//selector
//function
//constants
import { LAYOUT_WIDTH } from '../constants';
//styled
import { Container, ContainerBody } from './styled';


const LayoutSlider = () => {

    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <>
            <SliderScreen />
            <Container width={LAYOUT_WIDTH}>
                <ContainerBody>
                    <Outlet></Outlet>
                </ContainerBody>
            </Container>
        </>
    )
}

export default LayoutSlider