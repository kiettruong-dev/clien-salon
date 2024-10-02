import { Divider, Typography } from "antd"


const { Text } = Typography
const ServiceDetailScreens = () => {
    return (
        <div>
            <Divider style={{ borderColor: '#005C78' }} orientation="left">
                <Text style={{ textTransform: 'uppercase', color: '#005C78', fontSize: '28px' }}>Combo hair cut 1</Text>
            </Divider>
        </div>
    )
}

export default ServiceDetailScreens