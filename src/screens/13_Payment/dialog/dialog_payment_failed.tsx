//node_modules
import { Button, Modal, Result } from "antd"
import { useNavigate } from "react-router-dom"
import { Player } from "@lottiefiles/react-lottie-player"
//components
//actions
//selector
import { useHomeSelector } from "../../../stores/home/selector"
import { useAppDispatch } from "../../../stores"
import { setDialogOrderFailed, setIsFailed } from "../../../stores/home/slice"
import { useGlobalSelector } from "../../../stores/global/selector"
//function
//constants
import { URL } from "../../../constants/menu/url_menu"
import failed from '../../../assets/failed.json'
//styled


const DialogPaymentFailed = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const { dialogOrderFailed, isFailed } = useHomeSelector()
    const { userInfo } = useGlobalSelector()
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            closable={false}
            open={Boolean(dialogOrderFailed)}
            footer={null}
            width={480}
        >
            <Result
                icon={<Player
                    autoplay
                    loop
                    src={failed}
                ></Player>}
                status="error"
                title={`${isFailed}`}
                extra={[
                    <Button onClick={() => {
                        navigate(URL.home)
                        dispatch(setDialogOrderFailed(null))
                        dispatch(setIsFailed())
                    }} type="primary" >
                        Go Home
                    </Button>,
                    <Button 
                    onClick={()=>{
                        dispatch(setDialogOrderFailed(null))
                        dispatch(setIsFailed())
                        navigate(`/manager/${userInfo?._id}`)
                    }}
                    >Go Manager Order</Button>,
                ]}
            />
        </Modal>
    )
}

export default DialogPaymentFailed