//node_modules
import { Button, Carousel, Col, CountdownProps, Divider, Flex, Image, message, notification, Row, Space, Statistic, Tag, Typography } from "antd"
import { useContext, useEffect, useState } from "react";
import { CiStar } from "react-icons/ci";
import dayjs from 'dayjs'
//components
import { CustomArrow } from "../../components/custom_arrow";
//actions
//selector
//function
import { formatMoney } from "../../utils";
//constants
//styled
import { CsText } from "./styled";
import { useAppDispatch } from "../../stores";
import { get_card_service, get_detail_service } from "../../stores/home/actions";
import { useNavigate, useParams } from "react-router-dom";
import { useHomeSelector } from "../../stores/home/selector";
import { AuthContext } from "../../context/auth";
import { URL } from "../../constants/menu/url_menu";
import { TYPE_BOOKING } from "../../constants";
import { clientApi } from "../../apis/home";



const { Text, Paragraph } = Typography
const { Countdown } = Statistic
const ServiceDetailScreens = () => {


  // -------------------------- VAR ---------------------------

  const { serviceId } = useParams()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { detailService } = useHomeSelector()

  // -------------------------- STATE -------------------------
  const [imgThumbnail, setImgThumbnail] = useState<string>("")
  const { isUser } = useContext(AuthContext)
  const [api, contextHolder] = notification.useNotification();
  const [refresh, setRefresh] = useState(Date.now())

  // -------------------------- REDUX -------------------------
  // -------------------------- FUNCTION ----------------------
  const handleImgThumbnail = (img: string) => {
    setImgThumbnail(img)
  }
  const onFinish: CountdownProps['onFinish'] = () => {
    console.log('onFinish: ');

  };
  const handleAddToCard = async (serviceId: string) => {
    try {

      const result = await clientApi.add_card_service(serviceId)
      if (result) {
        message.success('Add to service card success')
        setRefresh(Date.now())
      }
    } catch (error) {
      console.log('error: ', error);
      const messageErr = (error as any).response.data.message;
      message.open({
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
  const handleClick = () => {
    if (isUser === false) {

      const key = `open${Date.now()}`;
      const btn = (
        <Space>
          <Button type="link" size="small" onClick={() => navigate(URL.home)}>
            Back home
          </Button>
          <Button type="primary" size="small" onClick={() => navigate(URL.login)}>
            Login
          </Button>
        </Space>
      );
      const close = () => {
        api.destroy()
      };
      api.open({
        message: 'Welcome to Master Barber!',
        description:
          'Please log in to continue booking your service.',
        btn,
        key,
        duration: null,
        placement: 'top',

        onClose: close,
      });
    } else {

      // const service =
      // []

      navigate(`/booking`, {
        state: {
          serviceId,
          typeService: detailService?.type.name,
          service: [detailService],
          price: detailService?.discountedPrice || detailService?.price,
          serviceDuration: detailService?.duration,
          type: TYPE_BOOKING.FORM_NOW
        }
      })
    }
  }
  // -------------------------- EFFECT ------------------------
  useEffect(() => {
    dispatch(get_card_service())
  }, [refresh, dispatch])
  useEffect(() => {
    dispatch(get_detail_service({ serviceId: serviceId as string }))
  }, [dispatch, serviceId])
  useEffect(() => {
    setImgThumbnail(detailService?.images[0] as string)
  }, [detailService])
  // -------------------------- RENDER ------------------------ 
  // -------------------------- MAIN --------------------------
  return (
    <div className="w-full">
      {contextHolder}
      <Divider style={{ borderColor: '#005C78' }} orientation="left">
        <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '28px' }}>{detailService?.name}</Text>
      </Divider>
      <Flex className="w-full" vertical>
        <Row gutter={[24, 24]} justify={'space-between'} align={'top'} className="w-full">
          <Col span={9}>
            <Image className="rounded-md" width={"100%"} height={350} src={imgThumbnail}></Image>
            <Carousel
              autoplay
              infinite={true}
              autoplaySpeed={5000}
              arrows={true}
              dots={false}
              slidesToShow={4}
              slidesToScroll={1}
              prevArrow={<CustomArrow type="pre" />}
              nextArrow={<CustomArrow type="next" />}
              responsive={[
                {
                  breakpoint: 1024,
                  settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                  }
                },
                {
                  breakpoint: 768,
                  settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,

                  }
                },
                {
                  breakpoint: 480,
                  settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                  }
                }
              ]}
            >
              {detailService?.images.map((e) =>
                <div className="justify-center !flex items-center pt-3 w-full">
                  <Space className="hover:scale-105 transition-all duration-300 cursor-pointer" >
                    <Image className="rounded-md" preview={false} width={65} height={65} src={e} onClick={() => handleImgThumbnail(e)}></Image>
                  </Space>
                </div>
              )}
            </Carousel>
          </Col>
          <Col span={14} className="h-[430px] ">
            <Flex vertical justify="space-between" className="h-full">
              <Flex gap={20} vertical className="mb-12">
                <Flex justify="space-between" align="center" >
                  <Flex gap={10} align="end">
                    <CsText size="18px">Price:</CsText>
                    <CsText className={`${detailService?.discountedPrice ? 'text-gray-300' : 'text-[#E88D67]'}`} delete={detailService?.discountedPrice ? true : false} size="22px">{formatMoney(detailService?.price)}đ</CsText>
                    {detailService?.discountedPrice
                      ?
                      <Flex align="center" gap={10}>
                        <CsText className="text-[#E88D67]" size="22px">{formatMoney(detailService.discountedPrice)}đ</CsText>
                        <Tag color="gold">-{detailService.discount}%</Tag>
                      </Flex>
                      : ""
                    }
                  </Flex>
                  <Flex gap={8}>
                    <CsText className="flex items-center gap-2" size="22px">{detailService?.ratings} / 5<CiStar size={25} /></CsText>
                    <CsText className="flex items-center gap-2" size="14px">({detailService?.ratingArr.length} reviews)</CsText>
                  </Flex>
                </Flex>
                <Flex gap={10} align="end">
                  <CsText size="18px">Duration:</CsText>
                  <CsText size="22px">{detailService?.duration} minutes</CsText>
                </Flex>
                {/* <Flex gap={10} align="end">
                  <CsText size="18px">Discount:</CsText>
                  <CsText size="22px">{detailService?.discount}%</CsText>
                </Flex> */}
                <Flex gap={10} align="end">
                  <CsText size="18px">Expiration date:</CsText>
                  <Countdown
                    valueStyle={{ fontSize: '22px' }}
                    value={detailService?.endDate ? dayjs(detailService.endDate).valueOf() : 0}
                    onFinish={onFinish} format='D day, HH:mm:ss' />
                </Flex>
                <Paragraph ellipsis={{ rows: 5 }}>
                  <div className="font-sans text-justify" dangerouslySetInnerHTML={{ __html: detailService?.description as string }} />
                </Paragraph>
              </Flex>
              <Flex gap={10}>
                <Button onClick={handleClick} className="w-full" type="primary">Booking Now</Button>
                <Button className="w-full" onClick={() => handleAddToCard(detailService?._id as string)} style={{ background: '#005C78' }} type="primary">Add to cart</Button>
              </Flex>
            </Flex>
          </Col>
        </Row>
        {/* <CsText className="mt-6 mb-4" size="22px">Procedure</CsText>
        <Steps
          progressDot
          items={[
            {
              title: 'Login',
              status: 'finish',

            },
            {
              title: 'Verification',
              status: 'finish',
            },

            {
              title: 'Done',
              status: 'finish',
            },
          ]}
        /> */}
      </Flex>
    </div >
  )
}

export default ServiceDetailScreens