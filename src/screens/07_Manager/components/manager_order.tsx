//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Space, Table, TableColumnsType, Tag, Tooltip } from "antd"
import { getColumnSearchProps } from "../../../utils/getColumnSearchProps";
import { CsText } from "../../../constants/styled";
import { formatMoney } from "../../../utils";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { TbCreditCardPay } from "react-icons/tb";
import { useAppDispatch } from "../../../stores";
import { useEffect } from "react";
import { get_all_order } from "../../../stores/home/actions";
import { useGlobalSelector } from "../../../stores/global/selector";
import { useHomeSelector } from "../../../stores/home/selector";
import { setDialogDetailOrder, setPagination } from "../../../stores/home/slice";
import { useNavigate } from "react-router-dom";

const ManagerOrder = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const { listOrder, total, skip, limit } = useHomeSelector()
    const { managerAccKey } = useGlobalSelector()
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        if (managerAccKey === 3) {

            dispatch(get_all_order({ queryParams: { skip: skip, limit: limit } }))
        }
    }, [limit, skip, managerAccKey, dispatch])
    // -------------------------- RENDER ------------------------ 
    const columns: TableColumnsType = [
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
            title: 'Payment status',
            dataIndex: 'paymentStatus',
            key: 'paymentStatus',
            filters: [
                {
                    text: 'Paid',
                    value: 'paid',
                },
                {
                    text: 'Unpaid',
                    value: 'unpaid',
                },

            ],
            filterSearch: true,
            onFilter: (value, record) => record?.paymentStatus === value as string,
            render: (_, record) => record.paymentStatus === 'paid'
                ? <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="green">{record.paymentStatus}</Tag>
                :
                <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="blue">{record.paymentStatus}</Tag>


        },


        {
            title: 'Delivery Status',
            dataIndex: 'deliveryStatus',
            key: 'deliveryStatus',
            render: (_, record) => record.deliveryStatus === 'success'
                ? <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="green">{record.deliveryStatus}</Tag>
                : record.deliveryStatus === 'pending'
                    ? <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="blue">{record.deliveryStatus}</Tag>
                    : <Tag style={{ fontSize: '15px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} color="red">{record.deliveryStatus}</Tag>,
            filters: [
                {
                    text: 'Success',
                    value: 'success',
                },
                {
                    text: 'Pending',
                    value: 'pending',
                },
                {
                    text: 'Canceled',
                    value: 'canceled',
                },
            ],
            filterSearch: true,
            onFilter: (value, record) => record.deliveryStatus.includes(value as string),

        },

        {
            title: 'Actions',
            key: 'operation',
            fixed: 'right',
            align: 'center',
            width: "8%",
            render: (_, record) => (
                <Space size="middle">
                    <Tooltip color='#ffbd5a' title="See detail">
                        <MdOutlineRemoveRedEye onClick={() => dispatch(setDialogDetailOrder(record._id))} className='hover:text-[#ffbd5a] cursor-pointer transition-all duration-300' size={23} />
                    </Tooltip>
                    {record.paymentStatus === 'unpaid' && <Tooltip color='#ffbd5a' title="Pay now">
                        <TbCreditCardPay onClick={() => navigate(`/payment/${record._id}`)} className='hover:text-[#ffbd5a] cursor-pointer transition-all duration-300' size={23} />
                    </Tooltip>}
                </Space>
            ),
        },
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Table
            title={() => <CsText size="20px">List Orders ({total})</CsText>}
            className="shadow-3xl px-1 rounded-md bg-white"
            // loading={loading}
            columns={columns}
            dataSource={listOrder}
            scroll={{ x: true }}
            pagination={{ pageSize: 5, total: total, showTotal: () => `Total ${total} items` }}
            onChange={(pagination) => {
                if (pagination.current && pagination.pageSize) {
                    const skip = (pagination.current - 1) * pagination.pageSize;
                    const limit = pagination.pageSize;
                    dispatch(setPagination({ skip, limit }));
                }
            }}
        />
    )
}

export default ManagerOrder