//node_modules
//components
//actions
//selector
//function
//constants
//styled
import { HiOutlineUserGroup } from "react-icons/hi2";
import { RiTwitterXFill } from "react-icons/ri";
import { SiZalo } from "react-icons/si";
import { IoDocumentTextOutline, IoLocationOutline } from "react-icons/io5";
import { TbTransform } from "react-icons/tb";
import { FiPhone } from "react-icons/fi";
import { LuFacebook, LuMail } from "react-icons/lu";
import logoWhite from '../../assets/Logo-white.png'
import { Col, Flex, Image, Typography } from "antd"
import { ContainerFooter, CsLogo } from "../styled"
import { IoIosTimer } from "react-icons/io";
import { BsShopWindow } from "react-icons/bs";

const FooterPage = () => {

    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <div className='bg-[#005C78] h-[200px]'>
            <ContainerFooter>
                <Col sm={6} lg={6}>
                    <CsLogo>
                        <Image preview={false} src={logoWhite} ></Image>
                    </CsLogo>
                    <Flex align="center" className="text-gray-300 gap-2" >
                        <IoLocationOutline size={18} />
                        <Typography.Text className="text-gray-300 text-base">Ninh Kieu, Can Tho</Typography.Text>
                    </Flex>
                    <Flex align="center" className="text-gray-300 gap-2" >
                        <FiPhone size={18} />
                        <Typography.Text className="text-gray-300 text-base">070.487.5988</Typography.Text>
                    </Flex>
                    <Flex align="center" className="text-gray-300 gap-2" >
                        <LuMail size={18} />
                        <Typography.Text className="text-gray-300 text-base">kietb2016977@student.ctu.edu</Typography.Text>
                    </Flex>
                </Col>
                <Col sm={6} lg={6} className="gap-4 fl">
                    <Flex gap={20} vertical>
                        <Flex align="center" className="text-gray-300 gap-2">
                            <IoIosTimer size={18} />
                            <Typography.Text className="text-gray-300 text-lg">Thứ 2 đến Chủ Nhật, 8h30 - 20h30</Typography.Text>
                        </Flex>
                        <Flex align="center" className="text-gray-300 gap-2">
                            <IoDocumentTextOutline size={18} />
                            <Typography.Text className="text-gray-300 text-lg">Chính sách bảo mật</Typography.Text>
                        </Flex>
                        <Flex align="center" className="text-gray-300 gap-2">
                            <TbTransform size={18} />
                            <Typography.Text className="text-gray-300 text-lg">Điều kiện giao dịch chung</Typography.Text>
                        </Flex>
                    </Flex>
                </Col>
                <Col sm={6} lg={6}>
                    <Flex gap={20} vertical>
                        <Flex align="center" className="text-gray-300 gap-2">
                            <HiOutlineUserGroup size={18} />
                            <Typography.Text className="text-gray-300 text-lg">About us</Typography.Text>
                        </Flex>
                        <Flex align="center" className="text-gray-300 gap-2">
                            <BsShopWindow size={18} />
                            <Typography.Text className="text-gray-300 text-lg">Shop product</Typography.Text>
                        </Flex>
                        <Flex align="center" className="text-gray-300 gap-2">
                            <LuFacebook size={20} />
                            <SiZalo size={30} />
                            <RiTwitterXFill size={18} />
                        </Flex>
                    </Flex>
                </Col>
            </ContainerFooter>
        </div>
    )
}

export default FooterPage