//node_modules
import { Button, Flex, Form, Input, Modal } from "antd"
//components
//actions
//selector
import { useGlobalSelector } from "../../../stores/global/selector"
import { useAppDispatch } from "../../../stores"
import { setDialogUpdatePass } from "../../../stores/global/slice"
import { LOGIN_TYPE } from "../../../stores/global/type"
import { useState } from "react"
import { clientApi } from "../../../apis/home"
//function
//constants
//styled



const ProfileUpdatePass = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    const [oldPassword, setOldPassword] = useState("")
    console.log('oldPassword: ', oldPassword);
    const [newPassword, setNewPassword] = useState("")
    console.log('newPassword: ', newPassword);
    const { dialogUpdatePass } = useGlobalSelector()
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        dispatch(setDialogUpdatePass(null))
    }
    const onChangeOldPass = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setOldPassword(e.target.value);
    };
    const onChangeNewPass = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setNewPassword(e.target.value);
    };
    const handleSubmit = async () => {
        const result = await clientApi.update_password(oldPassword, newPassword)
        console.log('result: ', result);
    }
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(dialogUpdatePass)}
            onCancel={handleClose}
            footer={null}
            title="Update your password"
            width={480}
        >
            {dialogUpdatePass?.loginType === LOGIN_TYPE.APP ?
                <Form className="mt-6">
                    <Flex vertical gap={10}>
                        <Form.Item
                            name="oldPassword"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your old password!',
                                },
                            ]}

                        >
                            <Input.Password onChange={onChangeOldPass} size="large" placeholder="Enter your old password" />
                        </Form.Item>
                        <Form.Item
                            name="newPassword"
                            rules={[
                                {
                                    required: true,
                                    message: 'Please input your new password!',
                                },
                            ]}
                            hasFeedback
                        >
                            <Input.Password size="large" placeholder="Enter your new password" />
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
                                        if (!value || getFieldValue('newPassword') === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('The new password that you entered do not match!'));
                                    },
                                }),
                            ]}
                        >
                            <Input.Password onChange={onChangeNewPass} size="large" placeholder="Enter your confirm new password" />
                        </Form.Item>
                    </Flex>
                    <Form.Item>
                        <Button onClick={handleSubmit} className="w-full" type="primary">Submit</Button>
                    </Form.Item>
                </Form>
                :
                <Form className="mt-6">
                    <Flex vertical gap={10}>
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
                            <Input.Password size="large" placeholder="Enter your password" />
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
                            <Input.Password onChange={onChangeNewPass} size="large" placeholder="Enter your confirm password" />
                        </Form.Item>
                    </Flex>
                    <Form.Item>
                        <Button onClick={handleSubmit} className="w-full" type="primary">Submit</Button>
                    </Form.Item>
                </Form>
            }

        </Modal>
    )
}

export default ProfileUpdatePass