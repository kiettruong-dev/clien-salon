//node_modules
import { Button, Carousel, Col, CountdownProps, Divider, Flex, Image, Row, Space, Statistic, Steps, Tag, Typography } from "antd"
import { useState } from "react";
import { CiStar } from "react-icons/ci";
import dayjs from 'dayjs'
//components
import { CustomArrow } from "../../components/custom_arrow";
//actions
//selector
//function
import { formatMoney } from "../../utils";
//constants
import { dataServiceItem } from "./data";
//styled
import { CsText } from "./styled";



const { Text, Paragraph } = Typography
const { Countdown } = Statistic
const ServiceDetailScreens = () => {


  // -------------------------- VAR ---------------------------
  const data = dataServiceItem
  // -------------------------- STATE -------------------------
  const [imgThumbnail, setImgThumbnail] = useState(data.images[0])
  // -------------------------- REDUX -------------------------
  // -------------------------- FUNCTION ----------------------
  const handleImgThumbnail = (img: string) => {
    setImgThumbnail(img)
  }
  const onFinish: CountdownProps['onFinish'] = () => {
    console.log('onFinish: ');

  };
  // -------------------------- EFFECT ------------------------
  // -------------------------- RENDER ------------------------ 
  // -------------------------- MAIN --------------------------
  return (
    <div className="w-full">
      <Divider style={{ borderColor: '#005C78' }} orientation="left">
        <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '28px' }}>{data.name}</Text>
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
              {data.images.map((e) =>
                <div className="justify-center !flex items-center pt-3 w-full">
                  <Space className="hover:scale-105 transition-all duration-300 cursor-pointer" >
                    <Image className="rounded-md" preview={false} width={65} height={65} src={e} onClick={() => handleImgThumbnail(e)}></Image>
                  </Space>
                </div>
              )}
            </Carousel>
          </Col>
          <Col span={14} className="">
            <Flex gap={20} vertical className="mb-12">
              <Flex justify="space-between" align="center" >
                <Flex gap={10} align="end">
                  <CsText size="18px">Price:</CsText>
                  <CsText className={`${data.discountedPrice ? 'text-gray-300' : 'text-[#E88D67]'}`} delete={data.discountedPrice ? true : false} size="22px">{formatMoney(data.price)}đ</CsText>
                  {data.discountedPrice
                    ?
                    <Flex align="center" gap={10}>
                      <CsText className="text-[#E88D67]" size="22px">{formatMoney(data.discountedPrice)}đ</CsText>
                      <Tag color="gold">-{data.discount}%</Tag>
                    </Flex>

                    : ""
                  }
                </Flex>


                <CsText className="flex items-center gap-2" size="22px">{data.ratings} / {data.ratings}<CiStar size={25} /></CsText>
              </Flex>
              <Flex gap={10} align="end">
                <CsText size="18px">Duration:</CsText>
                <CsText size="22px">{data.duration} minutes</CsText>

              </Flex>
              <Flex gap={10} align="end">
                <CsText size="18px">Discount:</CsText>
                <CsText size="22px">{data.discount}%</CsText>
              </Flex>
              <Flex gap={10} align="end">
                <CsText size="18px">Expiration date:</CsText>
                <Countdown
                  valueStyle={{ fontSize: '22px' }}
                  value={data?.endDate ? dayjs(data.endDate).valueOf() : 0}
                  onFinish={onFinish} format='D day, HH:mm:ss' />
              </Flex>
              <Paragraph ellipsis={{ rows: 5 }}>
                <div className="font-sans text-justify" dangerouslySetInnerHTML={{ __html: data?.description as string }} />
              </Paragraph>
            </Flex>
            <Button className="w-full" type="primary">Booking Now</Button>
          </Col>
        </Row>
        <CsText className="mt-6 mb-4" size="22px">Procedure</CsText>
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
        />
      </Flex>
    </div >
  )
}

export default ServiceDetailScreens