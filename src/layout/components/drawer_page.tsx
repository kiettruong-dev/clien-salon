//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Drawer, Image, Row } from "antd"
import { LAYOUT_DRAWER_WIDTH } from "../../constants"
import LayoutMenuHeader from "./components/layout_menu_header"
import logoBlack from '../../assets/logo-black.png'
import { useAppDispatch } from "../../stores"
import { setCollapsed } from "../../stores/global/slice"
import { useGlobalSelector } from "../../stores/global/selector"
import { useNavigate } from "react-router-dom"

const DrawerPage = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    const { isCollapsed } = useGlobalSelector()
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Drawer
            open={isCollapsed}
            onClose={() => dispatch(setCollapsed(!isCollapsed))}
            className='custom-drawer'
            width={LAYOUT_DRAWER_WIDTH}
            title={
                <Row justify='center' align='middle'>
                    <Image
                        style={{ padding: '30px 0px' }}
                        onClick={() => navigate('/')}
                        alt="logo"
                        src={logoBlack}
                        width={220}
                        preview={false}

                    />
                </Row>
            }
        >
            <LayoutMenuHeader isMobile />
        </Drawer>
    )
}

export default DrawerPage