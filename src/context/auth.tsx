// import { message } from "antd";
import { ReactNode, createContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAppDispatch } from "../stores";
import { useGlobalSelector } from "../stores/global/selector";
// import { setAccessToken } from "../stores/global/slice";
// import { authApi } from "../api/auth";
// import LoginScreen from "@/screens/00_Login/login_screen";
// import { URL } from "@/constants/menu/url";
// import { ROLES } from "@/constants";
// import { getUser } from "@/stores/global/actions";

interface AuthContextType {
    login: (username: string, password: string) => void;
    logout: () => void;
    isLogin: boolean;

}


export const AuthContext = createContext<AuthContextType>({
    login: () => null,
    logout: () => null,
    isLogin: false,

})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    // const navigate = useNavigate()
    const { accessToken } = useGlobalSelector()
    // const dispatch = useAppDispatch()
    const [isLogin, setIsLogin] = useState(!!accessToken)
    // console.log('setIsLogin: ', setIsLogin);
    // const [messageApi, contextHolder] = message.useMessage();
    const login = () => { }
    const logout = () => { }
    // const login = async (username: string, password: string) => {
    //     try {
    //         messageApi.open({
    //             type: 'loading',
    //             content: 'Loading...',
    //             duration: 1.2,
    //         });
    //         const rs = await authApi.login(username, password)
    //         dispatch(setAccessToken(rs.accessToken))
    //         dispatch(setRole(rs.role))
    //         setIsLogin(true)
    //         messageApi.destroy()
    //         message.success("Login success")
    //         if (rs.role === ROLES.ADMIN) {
    //             navigate(URL.adminDashboard, { replace: true });
    //             dispatch(getUser())
    //         } else if (rs.role === ROLES.BARBER) {
    //             navigate(URL.barberDashboard, { replace: true });
    //             dispatch(getUser())
    //         }
    //     } catch (error) {
    //         console.log('error: ', error);
    //         messageApi.destroy();
    //         const messageErr = (error as any).response.data.message;
    //         messageApi.open({
    //             type: 'error',
    //             content: `${messageErr}`,
    //             duration: 1.2
    //         })
    //         if (!messageErr) {
    //             message.error({
    //                 content: `Server error, please try again in a few minutes`,
    //                 duration: 1.2
    //             })
    //         }

    //     }

    // }
    // const logout = async () => {
    //     await authApi.logout()
    //     localStorage.removeItem("persist:primary-client");
    //     navigate(URL.login, { replace: true });
    //     setIsLogin(false);


    // };
    return (
        <AuthContext.Provider value={{ login, logout, isLogin }}>
            {children}
            {/* {contextHolder}
            {!isLogin || !accessToken?
                <LoginScreen />
                :
                children
            } */}
        </AuthContext.Provider>
    )
}