import { Player } from '@lottiefiles/react-lottie-player'
import notFound from '../../assets/page_not_found.json'
import { Flex } from 'antd'

const PageNotFoundScreen = () => {
    return (
        <Flex justify='center' align='center' className='w-full h-[50%]'>
            <div className='w-[550px] h-[550px]'>
                <Player
                    autoplay
                    loop
                    src={notFound}
                ></Player>
            </div>
        </Flex>
    )
}

export default PageNotFoundScreen