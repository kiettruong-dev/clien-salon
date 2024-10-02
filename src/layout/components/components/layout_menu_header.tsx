//node_modules
import { Flex, Menu } from 'antd'
import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
//components
//actions
//selector
//function
import { hightLightByUrl } from '../../../utils';
//constants
import { items } from '../../../constants/menu';
//styled

const LayoutMenuHeader = ({ isMobile }: { isMobile?: boolean }) => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    const { pathname } = useLocation()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClick = (url: string) => {
        navigate(url);
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    const menuItems = useMemo(() => {
        return items()
    }, [])
    const currentKey = hightLightByUrl(items(), pathname);
    // -------------------------- MAIN --------------------------

    return (
        <Menu
            selectedKeys={currentKey}
            mode={isMobile ? "inline" : "horizontal"}
            className='fixed-menu'
            _internalDisableMenuItemTitleTooltip={true}
            style={{ background: 'transparent', border: 'none', width: '100%', display: `${isMobile ? '' : 'flex'}`, justifyContent: 'center', alignItems: 'center' }}
        >
            {menuItems?.map((e) => {
                const label = e.label
                const key = e.key?.find(e => e)
                if (e.children) {
                    return (
                        <Menu.SubMenu
                            title={
                                <Flex
                                    onClick={() => handleClick(e.url ?? "")}
                                    align="center"
                                    gap={12}
                                    justify={isMobile ? "start" : "center"}
                                    style={{ height: "100%" }}
                                >
                                    {label}
                                </Flex>
                            }
                            key={key}

                        >
                            {e?.children?.map((it) => {
                                const subKey = it?.key?.find((item) => item);
                                return (
                                    <Menu.Item
                                        key={subKey}
                                        onClick={() => handleClick(it?.url as string)}
                                    >
                                        <Flex justify="start" align="center" gap={12}>
                                            {it?.label}
                                        </Flex>
                                    </Menu.Item>
                                );
                            })}
                        </Menu.SubMenu>
                    );
                }
                return (
                    <Menu.Item
                        key={key}
                        onClick={() => handleClick(e.url ?? "")}
                    >
                        <Flex
                            align='center'
                            gap={12}
                            justify={isMobile ? "start" : "center"}
                            className='h-full w-full'
                        >
                            {label}
                        </Flex>
                    </Menu.Item>)
            })}
        </Menu>
    )
}

export default LayoutMenuHeader