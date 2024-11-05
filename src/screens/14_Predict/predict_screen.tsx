import { Button, Col, Divider, Flex, Image, Row, Table, TableProps, Typography } from "antd"
import { useEffect, useRef, useState } from "react"
import { botApi } from "../../apis/bot"
import { FiUpload } from "react-icons/fi"
import { CsText } from "../../constants/styled"
import { codeShape } from "./data"
import { useAppDispatch } from "../../stores"
import { get_all_hair_color, get_all_hair_shape } from "../../stores/home/actions"
import { useHomeSelector } from "../../stores/home/selector"
import { HairStyleItem } from "../../stores/home/type"
import { setPagination } from "../../stores/home/slice"

const { Text } = Typography
const PredictScreen = () => {
    const dispatch = useAppDispatch()

    const imageRef = useRef<any>(null);
    const [image, setImage] = useState<any>()
    const [file, setFile] = useState<any>()
    const [render, setRender] = useState<any>()


    const [urlShape, setUrlShape] = useState<string>()
    const [urlFace, setUrlFace] = useState<string>()
    const [urlColor, setUrlColor] = useState<string>()

    const [imgNew, setImgNew] = useState<string>()

    const { listHairShape, totalListHairShape, skip, limit, listHairColor, totalListHairColor } = useHomeSelector()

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
    const handleImg = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            getBase64(e.target.files[0])
            setFile(e.target.files[0])
        }
    };
    const handlePredict = async () => {


        const formData = new FormData()
        formData.append('image', file)
        const result = await botApi.upload_image_bot(formData);
        if (result) {
            setUrlFace(result.face_url)
            dispatch(get_all_hair_shape({ queryParams: { skip: skip, limit: limit, code: result?.find?.shape } }))
            const faceFound = codeShape.find((item) => item.code === result?.find?.shape)
            setRender({
                shape: (faceFound?.shape as string).toLowerCase(),
                config: result.find.config
            })
        }
    }
    const handlePredictAgain = async () => {
        setFile(null)
        setImage("")
        setRender({
            shape: "",
            config: 0
        })
    }
    const handleSubmitHairFastGAN = async () => {
        const res = await botApi.hair_fast_gan({ url_shape: urlShape, url_face: urlFace, url_color: urlColor })
        if (res) {
            setImgNew(res.data)
        }
    }


    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Image',
            dataIndex: 'image',
            key: 'image',
            render: (_: any, record: any) => <Image width={100} height={100} src={record.image}></Image>
        },
    ];
    const rowSelectionShape: TableProps<HairStyleItem>['rowSelection'] = {
        type: 'radio',
        onChange: (_selectedRowKeys: React.Key[], selectedRows) => {
            const selectedRow = selectedRows[0];
            console.log('Selected Row:', selectedRow.image);
            setUrlShape(selectedRow.image);
        },
    };
    const rowSelectionColor: TableProps['rowSelection'] = {
        type: 'radio',
        onChange: (_selectedRowKeys: React.Key[], selectedRows) => {
            const selectedRow = selectedRows[0];
            console.log('Selected Row:', selectedRow.name);
            setUrlColor(selectedRow.image);

        },
    };
    useEffect(() => {
        dispatch(get_all_hair_color({ queryParams: { skip: skip, limit: limit } }))


    }, [skip, limit, dispatch])

    return (
        <div>
            <Divider style={{ borderColor: '#005C78' }} orientation="left">
                <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '28px' }}>Hair consultation</Text>
            </Divider>
            <Row gutter={[24, 24]}>
                <Col span={15} >
                    <Flex className="w-full" justify="space-between" gap={20}>
                        <div >
                            <div className="relative" onClick={() => imageRef.current.click()}>
                                {image ?
                                    <Image preview={false} width={375} height={375} className="rounded-md" src={image}></Image>
                                    :
                                    <div className="h-[375px] w-[375px] border border-dashed border-black rounded-md flex justify-center items-center flex-col cursor-pointer">
                                        <FiUpload size={45} />
                                        <CsText>Upload your face</CsText>
                                    </div>
                                }
                            </div>
                            <input ref={imageRef} style={{ display: 'none' }} type='file' onChange={handleImg} />
                        </div>
                        <Flex className="w-full" vertical gap={10}>
                            <Button className="w-full" disabled={!image || (image && render?.shape) ? true : false} type="primary" onClick={handlePredict}>Predict</Button>
                            <Button className="w-full" disabled={!image || (image && render?.shape) ? false : true} type="primary" onClick={handlePredictAgain}>Clear and predict again</Button>
                            <Flex gap={4}>
                                <CsText>Shape face:</CsText>
                                <CsText>{render?.shape}</CsText>
                            </Flex>
                            <Flex gap={4}>
                                <CsText>Accuracy:</CsText>
                                <CsText>{render?.config ? (render?.config * 100).toFixed(2) : 0}%</CsText>
                            </Flex>
                            <Divider />
                            <Button onClick={handleSubmitHairFastGAN}>Hair transplant</Button>
                        </Flex>
                    </Flex>
                </Col>
                <Col className="w-full " span={9}>
                    {
                        !imgNew ?
                            <div className="h-[375px] w-[375px] border border-dashed border-black rounded-md flex justify-center items-center flex-col">
                                <CsText>Result hair transplant</CsText>
                            </div> :
                            <Image src={imgNew} width='100%' height={375} className="rounded-md"></Image>
                    }
                </Col>
            </Row>

            <Row className="mt-12" gutter={[24, 24]} justify={'space-between'}>
                <Col className="w-full" span={12}>
                    <CsText>Choose shape</CsText>
                    <Table
                        scroll={{ x: true }}
                        pagination={{ pageSize: 2, total: totalListHairShape, showTotal: () => `Total ${totalListHairShape} items` }}
                        onChange={(pagination) => {
                            if (pagination.current && pagination.pageSize) {
                                const skip = (pagination.current - 1) * pagination.pageSize;
                                const limit = pagination.pageSize;
                                dispatch(setPagination({ skip, limit }));
                            }
                        }}
                        rowKey="_id"
                        rowSelection={rowSelectionShape}
                        dataSource={listHairShape}
                        columns={columns} />;
                </Col>
                <Col span={12}>
                    <CsText>Choose color</CsText>

                    <Table
                        scroll={{ x: true }}
                        pagination={{ pageSize: 2, total: totalListHairColor, showTotal: () => `Total ${totalListHairColor} items` }}
                        onChange={(pagination) => {
                            if (pagination.current && pagination.pageSize) {
                                const skip = (pagination.current - 1) * pagination.pageSize;
                                const limit = pagination.pageSize;
                                dispatch(setPagination({ skip, limit }));
                            }
                        }}
                        rowKey="_id"
                        rowSelection={rowSelectionColor}
                        dataSource={listHairColor}
                        columns={columns} />;
                </Col>
            </Row>
        </div >
    )
}

export default PredictScreen