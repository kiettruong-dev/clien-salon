//node_modules
import { Player } from "@lottiefiles/react-lottie-player"
import { Button, Divider, Flex, Form, Input, Space } from "antd"
import { FcGoogle } from "react-icons/fc";
import loginIcon from '../../assets/login.json'
import { CsText } from "./styled"
import { AiOutlineLock, AiOutlineMail } from "react-icons/ai";
import { URL } from "../../constants/menu/url_menu";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/auth";
//components
//actions
//selector
//function
//constants
//styled


const LoginScreen = () => {

    // -------------------------- VAR ---------------------------
    const navigate = useNavigate()
    // -------------------------- STATE -------------------------
    const { login, loginGoogle } = useContext(AuthContext)
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------

    const onFinish = (values: any) => {
        login(values?.email, values?.password)
        console.log('Received values of form: ', values);
    };

    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Flex justify="center" align="center">
            <Flex justify='space-between' align='center' className='w-fit h-fit shadow-3xl rounded-md p-8 bg-white'>
                <Flex vertical align="center" justify="center" gap={30}>
                    <Flex align="center" vertical>
                        <CsText size="30px" >Welcome to Master Barber</CsText>
                        <CsText size="16px" weight={400} italic >Welcome to Master Barber</CsText>
                    </Flex>
                    <Form
                        name="login"
                        className="w-full"
                        onFinish={onFinish}
                    >
                        <Flex gap={10} vertical>
                            <Form.Item
                                name="email"
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please input your Email!'
                                    },
                                    {
                                        type: 'email',
                                        message: 'The input is not valid e-mail!',
                                    },
                                ]}
                            >
                                <Input size="large" prefix={<AiOutlineMail size={20} />} placeholder="Your email" />
                            </Form.Item>
                            <Form.Item
                                name="password"
                                rules={[{ required: true, message: 'Please input your Password!' }]}
                            >
                                <Input.Password size="large" prefix={<AiOutlineLock size={20} />} type="password" placeholder="Password" />
                            </Form.Item>
                        </Flex>
                        <Form.Item>
                            <Flex justify="end" align="center">
                                <CsText className="hover:text-[#005C78] cursor-pointer" italic size="14px">Forgot password</CsText>
                            </Flex>
                        </Form.Item>
                        <Form.Item>
                            <Flex vertical align="center" >
                                <Button block size="large" type="primary" htmlType="submit">
                                    Log in
                                </Button>
                                <Divider>
                                    <CsText size="14px" italic className="text-gray-400">Or</CsText>
                                </Divider>

                                <Button onClick={() => loginGoogle()} block size="large" type="default">
                                    <FcGoogle size={20} />Log in with Google
                                </Button>
                                <Space style={{ marginTop: '8px' }}>
                                    <CsText size="14px">You have no account? <CsText size="14px" className="hover:text-[#005C78] cursor-pointer" onClick={(() => navigate(URL.register))}>Register now</CsText> </CsText>
                                </Space>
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
        </Flex>
    )
}

export default LoginScreen