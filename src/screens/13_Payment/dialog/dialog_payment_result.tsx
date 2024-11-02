//node_modules
import { Button, Modal, Result } from "antd"
import { Player } from "@lottiefiles/react-lottie-player"
import { useNavigate } from "react-router-dom"
//components
//actions
//selector
import { useHomeSelector } from "../../../stores/home/selector"
import { useAppDispatch } from "../../../stores"
import { setDialogOrder } from "../../../stores/home/slice"
import { useGlobalSelector } from "../../../stores/global/selector"
//function
//constants
import { URL } from "../../../constants/menu/url_menu"
import success from '../../../assets/success.json'
//styled




const DialogPaymentResult = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const { dialogOrder } = useHomeSelector()
    const { userInfo } = useGlobalSelector()
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            closable={false}
            open={Boolean(dialogOrder)}
            footer={null}

            width={480}
        >
            <Result
                icon={<Player
                    autoplay
                    loop
                    src={success}
                ></Player>}
                status="success"
                title="Successfully Purchased Product!"
                subTitle={`Order number: ${dialogOrder}`}
                extra={[
                    <Button onClick={() => {
                        navigate(URL.home)
                        dispatch(setDialogOrder(null))
                    }} type="primary" >
                        Go Home
                    </Button>,
                    <Button onClick={()=>{
                        dispatch(setDialogOrder(null))
                        navigate(`/manager/${userInfo?._id}`)
                    }} >Go Manager Order</Button>,
                ]}
            />
        </Modal>
    )
}

export default DialogPaymentResult