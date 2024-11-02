import {
    PayPalScriptProvider,
    PayPalButtons,
    usePayPalScriptReducer,

} from "@paypal/react-paypal-js";
import { useEffect } from "react";
import { clientApi } from "../../../apis/home";
// import { useAppDispatch } from "../../../stores";
// import { setDialogOrder } from "../../../stores/home/slice";

// interface OrderResponse {
//     id: string;
// }

// Define the type for the createOrder response
// async function createOrder(): Promise<string> {
//     return fetch("https://react-paypal-js-storybook.fly.dev/api/paypal/create-order", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//             cart: [
//                 {
//                     sku: "1blwyeo8",
//                     quantity: 2,
//                 },
//             ],
//         }),
//     })
//         .then((response) => response.json())
//         .then((order: OrderResponse) => {
//             return order.id;
//         });
// }

// Define the type for the onApprove parameter and response
// async function onApprove(data: { orderID: string }): Promise<void> {
//     return fetch("https://react-paypal-js-storybook.fly.dev/api/paypal/capture-order", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//             orderID: data.orderID,
//         }),
//     })
//         .then((response) => response.json())
//         .then((orderData) => {
//             // Handle orderData here
//         });
// }

// Define props for ButtonWrapper component
// interface ButtonWrapperProps {
//     showSpinner: boolean;
// }
// Custom component to wrap the PayPalButtons and show loading spinner
const ButtonWrapper = ({ currency, showSpinner, amount, payload, isSuccess }: any) => {
    const [{ isPending, options }, dispatch] = usePayPalScriptReducer();
    useEffect(() => {
        dispatch({
            type: "resetOptions",
            value: {
                ...options,
                currency: currency,
            },
        })
    }, [currency, showSpinner])

    const handleConfirm = async () => {
        const response = await clientApi.order_confirm(payload);
        if (response.status === 'success') {
            isSuccess(true)
        }

    };

    return (
        <>
            {(showSpinner && isPending) && <div className="spinner" />}
            <PayPalButtons
                style={{ layout: "vertical" }}
                disabled={false}
                forceReRender={[{ layout: "vertical" }, currency, amount]}
                fundingSource={undefined}
                createOrder={(_data, actions) =>
                    actions.order
                        .create({
                            purchase_units: [
                                {
                                    amount: { currency_code: currency, value: amount },
                                },
                            ],
                        })
                        .then((orderId) => orderId)
                }
                onApprove={async (_data, actions) =>
                    actions?.order?.capture().then(async (response) => {

                        if (response.status === "COMPLETED") {
                            handleConfirm();
                        }
                    })
                }
            />
        </>
    );
};

const Paypal = ({ amount, payload, setIsSuccess }: any) => {
    return (
        <div style={{ maxWidth: "750px", minHeight: "200px" }}>
            <PayPalScriptProvider options={{ clientId: "test", components: "buttons", currency: "USD" }}>
                <ButtonWrapper isSuccess={setIsSuccess} payload={payload} currency={"USD"} amount={amount} showSpinner={false} />
            </PayPalScriptProvider>
        </div>
    );
};

export default Paypal;
