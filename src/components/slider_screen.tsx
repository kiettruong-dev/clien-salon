import { Carousel, Image } from 'antd'
import { ImageBanner } from '../screens/02_Home/data'
import { ContainerBanner } from '../screens/02_Home/styled'
//node_modules
//components
//actions
//selector
//function
//constants
//styled

const SliderScreen = () => {

    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <div className='w-full'>
            <Carousel autoplay >
                {ImageBanner.map((img, index) =>
                    <ContainerBanner key={index}>
                        <Image preview={false} width='100%' height='100%' src={img}></Image>
                    </ContainerBanner>
                )}
            </Carousel>
        </div>
    )
}

export default SliderScreen