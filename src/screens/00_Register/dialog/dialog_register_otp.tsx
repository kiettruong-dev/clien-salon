//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Button, CountdownProps, Flex, Input, message, Modal, Statistic } from "antd"
import { useGlobalSelector } from "../../../stores/global/selector"
import { useAppDispatch } from "../../../stores"
import { setDialogOTP } from "../../../stores/global/slice"
import { Player } from "@lottiefiles/react-lottie-player"
import otpLock from '../../../assets/otp_lock.json'
import { CsText } from "../styled"
import dayjs from "dayjs"
import { OTPProps } from "antd/es/input/OTP"
import { useEffect, useState } from "react"
import { clientApi } from "../../../apis/home"
import { useNavigate } from "react-router-dom"
import { URL } from "../../../constants/menu/url_menu"


const { Countdown } = Statistic
const DialogRegisterOtp = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    const [messageApi, contextHolder] = message.useMessage();
    const [checkRetry, setCheckRetry] = useState<boolean>(true)
    const [countDown, setCountDown] = useState("")
    const [valueOTP, setValueOTP] = useState("")
    // -------------------------- REDUX -------------------------
    const { dialogOTP } = useGlobalSelector()
    // -------------------------- FUNCTION ----------------------
    const onChange: OTPProps['onChange'] = (value) => {
        setValueOTP(value);
    };
    const onFinish: CountdownProps['onFinish'] = () => {
        setCheckRetry(false)

    };
    const handleClose = () => {
        dispatch(setDialogOTP(null))
        setValueOTP("")
        setCountDown("")
        setCheckRetry(true)
    }
    const handleRetry = async () => {
        const result = await clientApi.send_otp(

            dialogOTP?.user.email as string,
            dialogOTP?.user.username as string,
        )
        setCountDown(result.expire)
        setValueOTP("")
        setCheckRetry(true)
    }

    const handleRegister = async () => {
        messageApi.open({
            type: 'loading',
            content: 'Registering...',
            duration: 0,
        });
        const resultRegister = await clientApi.register(
            {
                username: dialogOTP?.user.username as string,
                password: dialogOTP?.user.password as string,
                email: dialogOTP?.user.email as string,
                phone: dialogOTP?.user.phone as string,
                otp: valueOTP
            }
        )
        if (resultRegister) {
            messageApi.destroy();
            messageApi.open({
                type: 'success',
                content: 'Register success, please login',
                duration: 1,
            });
            handleClose()
            navigate(URL.login)
        }
    }
    const maskEmail = (email: string) => {
        if (!email) {
            return
        }
        const [localPart, domain] = email.split("@");
        const maskedLocal = localPart.slice(0, 3) + "*".repeat(localPart.length - 3);
        return `${maskedLocal}@${domain}`;
    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        setCountDown(dialogOTP?.exp as string)
    }, [dialogOTP?.exp])
    // -------------------------- RENDER ------------------------ 
    const formatEmail = maskEmail(dialogOTP?.user.email as string)
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(dialogOTP)}
            onCancel={handleClose}
            footer={null}
            width={520}
        >
            {contextHolder}
            <Flex justify="center" align="center" className="w-full" vertical gap={20}>
                <div className="w-40 h-40" >
                    <Player
                        autoplay
                        loop
                        src={otpLock}
                    ></Player>
                </div>
                <Flex vertical align="center">
                    <CsText>We have sent an OTP code to <CsText italic>{formatEmail}</CsText>,</CsText>
                    <CsText>please check your inbox.</CsText>
                </Flex>
                <Input.OTP className="!text-5xl h-3" onChange={onChange} />
                <Button onClick={handleRetry} size="large" disabled={checkRetry} type="default" className="w-full">
                    <CsText size="14px">Retry OTP within: </CsText>
                    <Countdown
                        valueStyle={{ fontSize: '16px' }}
                        value={countDown ? dayjs(countDown).valueOf() : 0}
                        onFinish={onFinish} format='mm:ss' />
                </Button>
                <Button onClick={handleRegister} size="large" className="w-full" type="primary">Submit</Button>
            </Flex>
        </Modal>
    )
}

export default DialogRegisterOtp