//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Flex, Typography } from "antd"

const TitleHome = ({ title, subTitle }: { title: string; subTitle: string }) => {

    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Flex vertical justify="center" align="center" className="mb-8">
            <Typography.Text style={{ fontSize: '14px', color: '#E88D67', fontFamily: 'Roboto', fontWeight: '600', letterSpacing: '4px' }}>{title}</Typography.Text>
            <Typography.Text style={{ fontSize: '46px', color: '#005C78' }}>{subTitle}</Typography.Text>
        </Flex>
    )
}

export default TitleHome