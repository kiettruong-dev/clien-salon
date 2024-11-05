//node_modules
import { Divider } from "antd"
//components
import HomeServices from "./components/home_services"
import HomeBarber from "./components/home_barber"
import HomeShop from "./components/home_shop"
//actions
//selector
//function
//constants
//styled


const HomeScreen = () => {

    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------

    // -------------------------- MAIN --------------------------

    return (
        <div className="h-fit w-full pb-4">
            <div>hoho</div>
            <HomeServices />
            <Divider className="my-16"></Divider>
            <HomeBarber />
            <Divider className="my-16"></Divider>
            <HomeShop />
        </div>
    )
}

export default HomeScreen