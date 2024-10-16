import { message } from "antd";
import { ReactNode, createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../stores";
import { useGlobalSelector } from "../stores/global/selector";
import { clientApi } from "../apis/home";
import { setAccessToken } from "../stores/global/slice";
import { URL } from "../constants/menu/url_menu";
import { useGoogleLogin } from "@react-oauth/google";


interface AuthContextType {
    login: (username: string, password: string, service: string) => void;
    logout: () => void;
    loginGoogle: () => void,
    isUser: boolean;

}


export const AuthContext = createContext<AuthContextType>({
    login: () => null,
    logout: () => null,
    loginGoogle: () => null,
    isUser: false,

})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const navigate = useNavigate()
    const { accessToken } = useGlobalSelector()
    const dispatch = useAppDispatch()
    const [isUser, setIsUser] = useState(!!accessToken)
    const [messageApi, contextHolder] = message.useMessage();

    const loginGoogle = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                const result = await clientApi.login_google(tokenResponse.access_token as string)
                dispatch(setAccessToken(result.accessToken))
                setIsUser(true)
                navigate(URL.home, { replace: true });

            } catch (error) {
                const messageErr = (error as any).response.data.message;
                messageApi.open({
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
        },
        onError: error => console.error('Login failed:', error),
    });


    const login = async (username: string, password: string, service: string) => {
        try {
            messageApi.open({
                type: 'loading',
                content: 'Loading...',
                duration: 1.2,
            });
            const rs = await clientApi.login(username, password, service)
            dispatch(setAccessToken(rs.accessToken))
            setIsUser(true)
            messageApi.destroy()
            message.success("Login success")
            navigate(URL.home, { replace: true });

        } catch (error) {
            console.log('error: ', error);
            messageApi.destroy();
            const messageErr = (error as any).response.data.message;
            messageApi.open({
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
    const logout = async () => {
        await clientApi.logout()
        localStorage.removeItem("persist:primary-client");
        dispatch(setAccessToken(""))
        setIsUser(false);
    };
    return (
        <AuthContext.Provider value={{ login, logout, isUser, loginGoogle }}>
            {children}
            {contextHolder}
        </AuthContext.Provider>
    )
}