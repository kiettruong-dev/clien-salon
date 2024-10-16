//node_modules
import { Button, Flex, Form, Image, Input, message, Space, Tag } from "antd"
import { AiOutlineEdit, AiOutlineMail, AiOutlinePhone, AiOutlineUser } from "react-icons/ai"
import { BsThreeDots } from "react-icons/bs"
import { IoMdClose } from "react-icons/io"
import { IoCalendarOutline, IoKeyOutline } from "react-icons/io5"
import dayjs from "dayjs"
import { useContext, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

//components
//actions
import { AuthContext } from "../../../context/auth"
//selector
import { useGlobalSelector } from "../../../stores/global/selector"
import { LOGIN_TYPE } from "../../../stores/global/type"
//function
//constants
import { URL } from "../../../constants/menu/url_menu"
//styled
import { CsText } from "../../../constants/styled"
import { useAppDispatch } from "../../../stores"
import { setDialogUpdatePass } from "../../../stores/global/slice"
import ProfileUpdatePass from "../dialog/profile_update_pass"
import { clientApi } from "../../../apis/home"
import { get_user } from "../../../stores/global/actions"



const ManagerProfile = () => {

    // -------------------------- VAR ---------------------------
    const [form] = Form.useForm()
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const imageRef = useRef<any>(null);
    const { isUser } = useContext(AuthContext)
    // -------------------------- STATE -------------------------
    const [image, setImage] = useState<any>()
    const [file, setFile] = useState<any>()
    const [editPhone, setEditPhone] = useState(true)
    const [valuePhone, setValuePhone] = useState("")
    const [editName, setEditName] = useState(true)
    const [valueName, setValueName] = useState("")
    const [messageApi, contextHolder] = message.useMessage();
    // -------------------------- REDUX -------------------------
    const { userInfo } = useGlobalSelector()
    // -------------------------- FUNCTION ----------------------
    const getBase64 = (file: any) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                resolve(reader.result);
                setImage(reader.result);
            };
            reader.onerror = (error) => {
                reject(error);
            };
            reader.readAsDataURL(file);
        });
    };
    const onChangePhone = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setValuePhone(e.target.value);
    };
    const onChangeName = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setValueName(e.target.value);
    };
    const handleImg = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            getBase64(e.target.files[0])
            setFile(e.target.files[0])
        }
    };
    const handleSubmit = async () => {
        try {
            messageApi.open({
                type: 'loading',
                content: 'Updating...',
                duration: 1.2,
            });
            const formData = new FormData();
            formData.append("image", file || userInfo?.avatar);
            formData.append("name", valueName);
            formData.append("phone", valuePhone);
            const result = await clientApi.update_profile(formData)
            if (result.message === 'success') {
                dispatch(get_user())
                setEditPhone(true)
                setEditName(true)
                messageApi.destroy()
                message.success("Update success")
            }
        } catch (error) {
            console.log('error: ', error);
            messageApi.destroy();
            const messageErr = (error as any).response.data.message;
            messageApi.open({
                type: 'error',
                content: `${messageErr}`,
                duration: 1.2
            })
            if (!messageErr) {
                message.error({
                    content: `Server error, please try again in a few minutes`,
                    duration: 1.2
                })
            }
        }

    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        setValuePhone(userInfo?.phone as string)
        setValueName(userInfo?.username as string)
    }, [userInfo])
    // -------------------------- RENDER ------------------------
    if (isUser === false) {
        navigate(URL.home)
    }
    // -------------------------- MAIN --------------------------
    return (
        <Form
            form={form}
        >
            {contextHolder}

            <Flex className="w-full" justify="space-between" align="center" gap={18}>
                <Flex align="center" gap={18}>
                    <div className="relative">
                        {!image ?
                            <Image preview={false} width={75} height={75} className='rounded-full ' src={userInfo?.avatar}></Image> :
                            <Image preview={false} width={75} height={75} className='rounded-full ' src={image}></Image>
                        }
                        {userInfo?.loginType === LOGIN_TYPE.GOOGLE ? false :
                            <>
                                <AiOutlineEdit onClick={() => imageRef.current.click()} className="cursor-pointer absolute bottom-0 right-0" size={20} />
                                <input ref={imageRef} style={{ display: 'none' }} type='file' onChange={handleImg} />
                            </>
                        }
                    </div>
                    <Flex vertical>
                        <Input
                            suffix={
                                userInfo?.loginType === LOGIN_TYPE.GOOGLE ? false :
                                    editName ?
                                        <AiOutlineEdit onClick={() => setEditName(false)} className="cursor-pointer" /> :
                                        <IoMdClose onClick={() => {
                                            setValueName(userInfo?.username as string)
                                            setEditName(true)
                                        }}
                                            className="cursor-pointer" />
                            }
                            readOnly={editName}
                            variant="borderless"
                            size="large"
                            style={{ width: 'fit-content', color: 'black', fontSize: '24px', padding: 0, borderBottom: `2px solid ${!editName ? '#005C78' : '#e3e3e3'}`, borderRadius: 0 }} defaultValue={userInfo?.username}
                            value={valueName}
                            onChange={onChangeName}
                        />
                        <CsText>Points: {userInfo?.points}</CsText>
                    </Flex>
                </Flex>
                <Tag className="text-xl" color="green">
                    {userInfo?.status}
                </Tag>
            </Flex>
            <Flex vertical className="mt-10" gap={30} justify="space-between">
                <Input prefix={<AiOutlineMail />} disabled variant="borderless" size="middle" style={{ color: 'black', fontSize: '20px', padding: 0, borderBottom: '2px solid #e3e3e3', borderRadius: 0, }} defaultValue={userInfo?.email}></Input>
                <Input
                    suffix={
                        editPhone ?
                            <AiOutlineEdit onClick={() => setEditPhone(false)} className="cursor-pointer" /> :
                            <IoMdClose onClick={() => {
                                setValuePhone(userInfo?.phone as string)
                                setEditPhone(true)
                            }}
                                className="cursor-pointer" />
                    }
                    prefix={<AiOutlinePhone />}
                    readOnly={editPhone}
                    variant="borderless"
                    size="middle"
                    style={{ color: 'black', fontSize: '20px', padding: 0, borderBottom: `2px solid ${!editPhone ? '#005C78' : '#e3e3e3'}`, borderRadius: 0, }}
                    placeholder="Please enter your number phone"
                    defaultValue={userInfo?.phone}
                    value={valuePhone}
                    onChange={onChangePhone}
                    onKeyPress={(event) => {
                        if (!/[0-9]/.test(event.key)) {
                            event.preventDefault();
                        }
                    }}
                    inputMode="numeric"
                    maxLength={10}
                />
                <Flex justify="space-between" className="w-full border-b-2 border-b-[#e3e3e3]" gap={10} align="center">
                    <Flex gap={8}>
                        <IoKeyOutline size={20} />
                        <Flex>{[1, 2, 3].map(() => <BsThreeDots size={30} />)}</Flex>
                    </Flex>
                    <AiOutlineEdit onClick={() => dispatch(setDialogUpdatePass(userInfo))} className="cursor-pointer" size={20} />
                </Flex>
                <Flex className="w-full" gap={10} align="center">
                    <AiOutlineUser size={20} />
                    <CsText size="20px">{userInfo?.roles}</CsText>
                </Flex>
                <Flex justify="space-between" className="w-full" gap={10} align="center">
                    <Space>
                        <IoCalendarOutline size={20} />
                        <CsText size="20px">{dayjs(userInfo?.createdAt).format('DD/MM/YYYY, hh:mm')}</CsText>
                    </Space>
                    <Form.Item >

                        <Button onClick={handleSubmit} type="primary" disabled={file || !editPhone || !editName ? false : true}>Update</Button>
                    </Form.Item>
                </Flex>
            </Flex>
            <ProfileUpdatePass />
        </Form>
    )
}

export default ManagerProfile