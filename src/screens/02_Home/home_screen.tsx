import { Carousel, Image } from "antd"
import { ImageBanner } from "./data";
import { ContainerBanner } from "./styled";

const HomeScreen = () => {

    return (
        <div className="h-screen w-full">
            <Carousel autoplay>
                {ImageBanner.map((img) =>
                    <ContainerBanner>
                        <Image preview={false} width='100%' height='100%' className="rounded-lg" src={img}></Image>
                    </ContainerBanner>
                )}
            </Carousel>
            home
        </div>
    )
}

export default HomeScreen