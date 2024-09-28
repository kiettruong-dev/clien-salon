import { Avatar, Image, Typography } from 'antd'
import logoBlack from '../../assets/logo-black.png'

import { TiUserOutline } from 'react-icons/ti'
import { HEIGHT } from '../../constants'
import LayoutMenuHeader from './components/layout_menu_header'
import { ContainerHeard } from '../styled'



const HeaderPage = () => {

    return (
        <div className={`h-[${HEIGHT}px] w-full`}>
            <ContainerHeard>
                <div className='w-full'>
                    <Image preview={false} src={logoBlack} width={250} height={50}></Image>
                </div>
                <div className='w-full'>
                    <LayoutMenuHeader />
                </div>
                <div className='flex justify-end gap-4 items-center w-full'>
                    <Typography.Text>Kent</Typography.Text>
                    <Avatar size={"large"} icon={<TiUserOutline />} />

                </div>
            </ContainerHeard>
        </div >
    )
}

export default HeaderPage