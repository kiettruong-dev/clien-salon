//node_modules
import { useEffect } from "react";
import { Space, Table, TableColumnsType, Tag, Tooltip } from "antd"
import { MdOutlineRemoveRedEye } from "react-icons/md";
//components
//actions
//selector
import { get_all_history_cut } from "../../../stores/home/actions";
import { useAppDispatch } from "../../../stores";
import { HistoryCutType } from "../../../stores/home/type";
import { useHomeSelector } from "../../../stores/home/selector";
//function
import { getColumnSearchProps } from "../../../utils/getColumnSearchProps";
import { formatMoney } from "../../../utils";
//constants
import { CsText } from "../../../constants/styled";
import { StatusHistoryCut } from "../../../constants";
import { setDialogDetailHistoryCut, setPagination } from "../../../stores/home/slice";
import { useGlobalSelector } from "../../../stores/global/selector";
//styled

const ManagerHistoryCut = () => {


    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const { historyCut, skip, limit, total } = useHomeSelector()
    const { managerAccKey } = useGlobalSelector()

    // -------------------------- FUNCTION ----------------------
    const handleDetail = (historyId: string) => {
        dispatch(setDialogDetailHistoryCut(historyId))
    }
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        if (managerAccKey === 4)
            dispatch(get_all_history_cut({ queryParams: { skip: skip, limit: limit } }))
    }, [limit, skip, dispatch, managerAccKey])
    // -------------------------- RENDER ------------------------ 
    const columns: TableColumnsType<HistoryCutType> = [
        {
            title: 'Order id',
            dataIndex: '_id',
            key: '_id',
            sorter: (a, b) => a._id.localeCompare(b._id),
            sortDirections: ['descend', 'ascend'],
            ...getColumnSearchProps("_id"),
            render: (_, record) => <CsText size="15px" copyable>{record._id}</CsText>

        },
        {
            title: 'Price (vnđ)',
            dataIndex: 'price',
            key: 'price',
            sorter: (a, b) => a.price - b.price,
            sortDirections: ['descend', 'ascend'],
            render: (_, record) => <div style={{ textAlign: 'end', width: '100%' }}>
                <CsText size="15px">{formatMoney(record.price)}</CsText>
            </div>
        },
        {
            title: 'Services',
            dataIndex: 'service',
            key: 'service',
            render: (_, record) => <div >
                {record?.services?.map((e) => <Tag>{e.name}</Tag>)}

            </div>
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            filters: [
                {
                    text: StatusHistoryCut.COMPLETED.toUpperCase(),
                    value: StatusHistoryCut.COMPLETED,
                },
                {
                    text: StatusHistoryCut.CANCELED.toUpperCase(),
                    value: StatusHistoryCut.CANCELED,
                },

            ],
            filterSearch: true,
            onFilter: (value, record) => record?.status === value as string,
            render: (_, record) => {
                let tagColor;

                switch (record.status) {

                    case StatusHistoryCut.COMPLETED:
                        tagColor = "green";
                        break;

                    default:
                        tagColor = "red";
                        break;
                }

                return (
                    <Tag
                        style={{
                            fontSize: '15px',
                            height: '30px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            width: '100%',
                        }}
                        color={tagColor}
                    >
                        {record.status.toUpperCase()}
                    </Tag>
                );
            }

        },
        // {
        //     title: 'Payment status',
        //     dataIndex: 'paymentStatus',
        //     key: 'paymentStatus',
        //     filters: [
        //         {
        //             text: 'Paid',
        //             value: 'paid',
        //         },
        //         {
        //             text: 'Unpaid',
        //             value: 'unpaid',
        //         },
        //         {
        //             text: 'Canceled',
        //             value: 'canceled',
        //         },
        //     ],
        //     filterSearch: true,
        //     onFilter: (value, record) => record?.paymentStatus === value as string,
        //     render: (_, record) => record.paymentStatus === 'paid'
        //         ? <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="green">{record.paymentStatus}</Tag>
        //         : record.paymentStatus === 'unpaid'
        //             ? <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="blue">{record.paymentStatus}</Tag>
        //             : <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="red">{record.paymentStatus}</Tag>

        // },


        // {
        //     title: 'Delivery Status',
        //     dataIndex: 'deliveryStatus',
        //     key: 'deliveryStatus',
        //     render: (_, record) => record.deliveryStatus === 'success'
        //         ? <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="green">{record.deliveryStatus}</Tag>
        //         : record.deliveryStatus === 'pending'
        //             ? <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="blue">{record.deliveryStatus}</Tag>
        //             : <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="red">{record.deliveryStatus}</Tag>,
        //     filters: [
        //         {
        //             text: 'Success',
        //             value: 'success',
        //         },
        //         {
        //             text: 'Pending',
        //             value: 'pending',
        //         },
        //         {
        //             text: 'Canceled',
        //             value: 'canceled',
        //         },
        //     ],
        //     filterSearch: true,
        //     onFilter: (value, record) => record.deliveryStatus.includes(value as string),

        // },

        {
            title: 'Actions',
            key: 'operation',
            fixed: 'right',
            align: 'center',
            width: "8%",
            render: (_, record) => (
                <Space size="middle">
                    <Tooltip color='#ffbd5a' title="See detail">
                        <MdOutlineRemoveRedEye onClick={() => handleDetail(record._id)} className='hover:text-[#ffbd5a] cursor-pointer transition-all duration-300' size={23} />
                    </Tooltip>

                </Space>
            ),
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Table
            title={() => <CsText size="20px">List History Cut ({total})</CsText>}
            className="shadow-3xl px-1 rounded-md bg-white"
            // loading={loading}
            columns={columns}
            dataSource={historyCut}
            scroll={{ x: true }}
            pagination={{ pageSize: 5, total: total, showTotal: () => `Total ${total} items` }}
            onChange={(pagination) => {
                if (pagination.current && pagination.pageSize) {
                    const skip = (pagination.current - 1) * pagination.pageSize;
                    console.log('skip: ', skip);
                    const limit = pagination.pageSize;
                    console.log('limit: ', limit);
                    dispatch(setPagination({ skip, limit }));
                }
            }}
        />
    )
}

export default ManagerHistoryCut