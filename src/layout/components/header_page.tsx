import { Avatar, Badge, Button, Col, Grid, Image, Typography } from 'antd'
import logoBlack from '../../assets/logo-black.png'
import { BsHandbag } from "react-icons/bs";
import LayoutMenuHeader from './components/layout_menu_header'
import { ContainerHeard, CsLogo } from '../styled'
import DrawerPage from './drawer_page';
import { FaBarsStaggered } from "react-icons/fa6";
import { setCollapsed } from '../../stores/global/slice';
import { useAppDispatch } from '../../stores';
import { useGlobalSelector } from '../../stores/global/selector';
import avt from '../../assets/Logo-admin.jpg'
import { useNavigate } from 'react-router-dom';
import { URL } from '../../constants/menu/url_menu';
import { FiLogIn } from 'react-icons/fi';

const { useBreakpoint } = Grid
const HeaderPage = () => {
    const isUser = true
    const navigate = useNavigate()
    const screens = useBreakpoint()
    const dispatch = useAppDispatch()
    const { isCollapsed } = useGlobalSelector()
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
                        <Badge size='small' count={101} offset={[0, 25]} overflowCount={30}>
                            <BsHandbag size={25} />
                        </Badge>
                        {
                            isUser ? <Button onClick={handleLogin} type='primary'>Login <FiLogIn /></Button>

                                :
                                <div className='flex items-center gap-3 2xs:gap-1'>
                                    <Typography.Text>Kent</Typography.Text>
                                    <Avatar className='w-10 h-10 2xs:w-7 2xs:h-7' src={avt} />
                                </div>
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