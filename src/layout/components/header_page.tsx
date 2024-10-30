import { Avatar, Badge, Button, Col, Dropdown, Grid, Image, MenuProps, Tooltip, Typography } from 'antd'
import logoBlack from '../../assets/logo-black.png'
import { BsHandbag } from "react-icons/bs";
import LayoutMenuHeader from './components/layout_menu_header'
import { ContainerHeard, CsLogo, CsText } from '../styled'
import DrawerPage from './drawer_page';
import { FaBarsStaggered } from "react-icons/fa6";
import { setCollapsed } from '../../stores/global/slice';
import { useAppDispatch } from '../../stores';
import { useGlobalSelector } from '../../stores/global/selector';
import { useNavigate } from 'react-router-dom';
import { URL } from '../../constants/menu/url_menu';
import { FiLogIn } from 'react-icons/fi';
import { useContext } from 'react';
import { AuthContext } from '../../context/auth';
import { AiOutlineUser } from 'react-icons/ai';
import { IoCartOutline } from 'react-icons/io5';
import { useHomeSelector } from '../../stores/home/selector';
//node_modules
//components
//actions
//selector
//function
//constants
//styled

const { useBreakpoint } = Grid
const HeaderPage = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const screens = useBreakpoint()
    // -------------------------- STATE -------------------------
    const { userInfo, isCollapsed } = useGlobalSelector()
    const { cardService, cardProduct } = useHomeSelector()
    const { isUser, logout } = useContext(AuthContext)
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------

    // -------------------------- RENDER ------------------------
    const items: MenuProps['items'] = [
        {
            key: '1',
            label: <CsText size='14px'>Points: {userInfo?.points}</CsText>,
            disabled: true,

        },
        {
            type: 'divider',
        },
        {
            key: '2',
            label: 'Manager account',
            icon: <AiOutlineUser size={20} />,
            onClick: () => navigate(`manager/${userInfo?._id}`)
        },


        {
            type: 'divider',
        },
        {
            key: '3',
            label: <Button className='w-full' onClick={logout} type='primary'>Logout <FiLogIn /></Button>,
        },
    ];
    // -------------------------- MAIN --------------------------

    const handleLogin = () => {
        navigate(URL.login)
    }
    return (
        <div className={`h-20 w-full`}>
            <ContainerHeard>
                <Col sm={12} lg={6}>
                    <CsLogo>
                        <Image preview={false} src={logoBlack} ></Image>
                    </CsLogo>
                </Col>
                {
                    screens.lg || screens.xl || screens.xxl ?
                        <Col sm={0} lg={12}>
                            <LayoutMenuHeader />
                        </Col>
                        :
                        <DrawerPage />

                }
                <Col sm={12} lg={6}>
                    <div className='flex justify-end gap-8 2xs:gap-4 items-center w-full'>
                        <Tooltip color='#ffbd5a' title="Cart service" className='cursor-pointer'>
                            <Badge onClick={() => navigate(URL.cartService)} size='small' count={cardService?.totalItem} offset={[0, 25]} overflowCount={30}>
                                <BsHandbag size={25} />
                            </Badge>
                        </Tooltip>
                        <Tooltip color='#ffbd5a' title="Cart product" className='cursor-pointer'>
                            <Badge onClick={() => navigate(URL.cartProduct)} size='small' count={cardProduct?.totalItem} offset={[0, 25]} overflowCount={30}>
                                <IoCartOutline size={25} />
                            </Badge>
                        </Tooltip>
                        {
                            !isUser ? <Button onClick={handleLogin} type='primary'>Login <FiLogIn /></Button>

                                :
                                <Dropdown menu={{ items }}>
                                    <div className='flex items-center gap-3 2xs:gap-1'>
                                        <Typography.Text>{userInfo?.username}</Typography.Text>
                                        <Avatar className='w-10 h-10 2xs:w-7 2xs:h-7' src={userInfo?.avatar} />

                                    </div>
                                </Dropdown>
                        }
                        {
                            screens.lg || screens.xl || screens.xxl ?
                                "" :
                                <FaBarsStaggered className='w-6 h-6 2xs:w-5 2xs:h-5' onClick={() => dispatch(setCollapsed(!isCollapsed))} />
                        }
                    </div>
                </Col>
            </ContainerHeard>
        </div >
    )
}

export default HeaderPage