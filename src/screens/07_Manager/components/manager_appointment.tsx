//node_modules
import { Flex, Table, TableColumnsType, Tag } from "antd";
//components
//actions
//selector
import { useAppDispatch } from "../../../stores";
import { setPagination } from "../../../stores/home/slice";
import { AppointmentType } from "../../../stores/home/type";
//function
import { formatMoney } from "../../../utils";
//constants
import { StatusAppointment } from "../../../constants";
//styled
import { CsText } from "../../../constants/styled";
import { useHomeSelector } from "../../../stores/home/selector";
import { get_appointment_user } from "../../../stores/home/actions";
import { useEffect } from "react";
import { useGlobalSelector } from "../../../stores/global/selector";

const ManagerAppointment = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    const { appointmentUser, total, skip, limit } = useHomeSelector()
    const { managerAccKey } = useGlobalSelector()
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    useEffect(() => {
        if (managerAccKey === 5) {

            dispatch(get_appointment_user({ queryParams: { skip: skip, limit: limit } }))
        }
    }, [limit, skip, dispatch, managerAccKey])
    // -------------------------- RENDER ------------------------ 
    const columns: TableColumnsType<AppointmentType> = [
        {
            title: 'Services',
            dataIndex: 'service',
            key: 'service',
            render: (_, record) => <div >
                {record?.services?.map((e: any) => <Flex vertical className="w-full h-full pt-1" >
                    <div>
                        <Tag>{e.name}</Tag>
                    </div>
                </Flex>)}

            </div>
        },
        {
            title: 'Duration (minutes)',
            dataIndex: 'duration',
            key: 'duration',
            // sorter: (a, b) => a.duration.localeCompare(b.duration),
            sortDirections: ['descend', 'ascend'],
            render: (_, record) => <div style={{ textAlign: 'end', width: '100%' }} >
                <CsText size="15px">{record.duration}</CsText>
            </div>


        },
        {
            title: 'Barber',
            dataIndex: 'barber',
            key: 'barber',
            sortDirections: ['descend', 'ascend'],
            render: (_, record) => <CsText size="15px">{record?.barber?.username}</CsText>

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
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            filters: [
                {
                    text: StatusAppointment.BOOKED.toUpperCase(),
                    value: StatusAppointment.BOOKED,
                },
                {
                    text: StatusAppointment.CONFIRMED.toUpperCase(),
                    value: StatusAppointment.CONFIRMED,
                },
                {
                    text: StatusAppointment.IN_PROGRESS.toUpperCase(),
                    value: StatusAppointment.IN_PROGRESS,
                },
                {
                    text: StatusAppointment.CANCELED.toUpperCase(),
                    value: StatusAppointment.CANCELED,
                },

            ],
            filterSearch: true,
            onFilter: (value, record) => record?.status === value as string,
            render: (_, record) => {
                let tagColor;

                switch (record.status) {
                    case StatusAppointment.BOOKED:
                        tagColor = "cyan";
                        break;
                    case StatusAppointment.CONFIRMED:
                        tagColor = "green";
                        break;
                    case StatusAppointment.IN_PROGRESS:
                        tagColor = "orange";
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
    ];
    // -------------------------- MAIN --------------------------
    return (
        <Table
            title={() => <CsText size="20px">Appointment ({total})</CsText>}
            className="shadow-3xl px-1 rounded-md bg-white"
            // loading={loading}
            columns={columns}
            dataSource={appointmentUser}
            scroll={{ x: true }}
            pagination={{ pageSize: 5, total: Number(total), showTotal: () => `Total ${total} items` }}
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

export default ManagerAppointment