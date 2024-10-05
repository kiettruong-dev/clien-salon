//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Button, Flex, Input, Modal, Rate } from "antd"
import { useProductSelector } from "../../../stores/products/selector"
import { useAppDispatch } from "../../../stores"
import { setDialogProductReview } from "../../../stores/products/slice"
import { useState } from "react"

const { TextArea } = Input
const DialogReview = () => {

    // -------------------------- VAR ---------------------------
    const dispatch = useAppDispatch()
    // -------------------------- STATE -------------------------
    const [valueComment, setValueComment] = useState("")
    // -------------------------- REDUX -------------------------
    const { dialogProductReview } = useProductSelector()
    // -------------------------- FUNCTION ----------------------
    const handleClose = () => {
        dispatch(setDialogProductReview(null))
        setValueComment("")
    }
    const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setValueComment(e.target.value);
    };
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------ 
    // -------------------------- MAIN --------------------------
    return (
        <Modal
            open={Boolean(dialogProductReview)}
            onCancel={handleClose}
            footer={null}
            title="Write your review"
            width={480}
        >
            <Flex vertical gap={20}>
                <Rate allowHalf defaultValue={5} className="text-[#E88D67]"></Rate>
                <TextArea
                    value={valueComment}
                    showCount
                    maxLength={100}
                    onChange={onChange}
                    placeholder="your comment"
                    style={{ height: 120, resize: 'none', marginBottom: '10px' }}
                />
                <Button type="primary">Submit</Button>
            </Flex>
        </Modal>
    )
}

export default DialogReview