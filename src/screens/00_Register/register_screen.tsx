//node_modules
//components
//actions
//selector
//function
//constants

import { Button, Flex, Form, Input, message } from "antd"
import { CsText } from "./styled"
import { Player } from "@lottiefiles/react-lottie-player"
import loginIcon from '../../assets/login.json'
import { URL } from "../../constants/menu/url_menu"
import { useNavigate } from "react-router-dom"
import { AiOutlineLock, AiOutlineMail, AiOutlinePhone, AiOutlineUser } from "react-icons/ai"
import { clientApi } from "../../apis/home"
import { useAppDispatch } from "../../stores"
import { setDialogOTP } from "../../stores/global/slice"
import DialogRegisterOtp from "./dialog/dialog_register_otp"

//styled
const RegisterScreen = () => {
    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    const [form] = Form.useForm()
    const navigate = useNavigate()
    // -------------------------- STATE -------------------------
    const [messageApi, contextHolder] = message.useMessage();
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleSubmit = () => {
        messageApi.open({
            type: 'loading',
            content: 'Sending otp...',
            duration: 0,
        });
        form.validateFields()
            .then(async (res) => {
                const result = await clientApi.send_otp(

                    res.email,
                    res.username,
                )
                messageApi.destroy();
                if (result.message === 'success') {
                    dispatch(setDialogOTP({
                        user: {

                            username: res.username,
                            password: res.password,
                            phone: res.phone,
                            email: res.email,
                        },
                        exp: result.expire
                    }))
                }

            }).catch((err) => {
                console.log('err: ', err);
                messageApi.destroy();


                message.error({
                    content: "Something went wrong. Please try to again!",
                    duration: 1,
                });

            })
    }

    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Flex justify="center" align="center">
            {contextHolder}
            <Flex justify='space-between' align='center' className='w-fit h-fit shadow-3xl rounded-md p-8 bg-white'>
                <Flex vertical align="center" justify="center" gap={30}>
                    <Flex align="center" vertical>
                        <CsText size="30px" >Welcome to Master Barber</CsText>
                        <CsText size="16px" weight={400} italic >Register to Master Barber</CsText>
                    </Flex>
                    <Form
                        layout="vertical"
                        style={{ width: '100%' }}
                        form={form}
                    >
                        <Form.Item
                            name="username"
                            tooltip="What do you want others to call you?"
                            rules={[{ required: true, message: 'Please input your username!', whitespace: true }]}
                        >
                            <Input prefix={<AiOutlineUser size={20} />} size="large" placeholder="Enter user name" />
                        </Form.Item>
                        <Form.Item
                            name="email"
                            rules={[
                                {
                                    type: 'email',
                                    message: 'The input is not valid e-mail!',
                                },
                                {
                                    required: true,
                                    message: 'Please input your e-mail!',
                                },
                            ]}
                        >
                            <Input prefix={<AiOutlineMail size={20} />} size="large" placeholder="Enter your email" />
                        </Form.Item>
                        <Form.Item
                            name="phone"
                            rules={[
                                { required: true, message: 'Please input your phone number!' },
                                {
                                    pattern: /^[0-9]+$/,
                                    message: 'Phone number must be digits only!'
                                },
                            ]}
                        >
                            <Input
                                onKeyPress={(event) => {
                                    if (!/[0-9]/.test(event.key)) {
                                        event.preventDefault(); // Chặn các ký tự không phải số
                                    }
                                }}
                                inputMode="numeric"
                                maxLength={10} prefix={<AiOutlinePhone size={20} />} size="large" placeholder="Enter your phone number" />
                        </Form.Item>
                        <Form.Item
                            name="password"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your password!',
                                },
                            ]}
                            hasFeedback
                        >
                            <Input.Password prefix={<AiOutlineLock size={20} />} size="large" placeholder="Enter your password" />
                        </Form.Item>

                        <Form.Item
                            name="confirm"
                            dependencies={['password']}
                            hasFeedback
                            rules={[
                                {
                                    required: true,
                                    message: 'Please confirm your password!',
                                },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue('password') === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('The new password that you entered do not match!'));
                                    },
                                }),
                            ]}
                        >
                            <Input.Password prefix={<AiOutlineLock size={20} />} size="large" placeholder="Enter your confirm password" />
                        </Form.Item>
                        <Form.Item >
                            <Flex gap={10} align="center" vertical>
                                <Button size="large" className="w-full" type="primary" onClick={handleSubmit}>
                                    Register
                                </Button>
                                <CsText size="14px">Already have an account? <CsText size="14px" className="hover:text-[#005C78] cursor-pointer" onClick={(() => navigate(URL.login))}>Sign in now</CsText> </CsText>
                            </Flex>
                        </Form.Item>
                    </Form>
                </Flex>
                <div className='w-[350px] h-[250px]'>
                    <Player
                        autoplay
                        loop
                        src={loginIcon}
                    ></Player>
                </div>
            </Flex>
            <DialogRegisterOtp />
        </Flex>
    )
}

export default RegisterScreen