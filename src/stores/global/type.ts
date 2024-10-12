
export interface UserType {
    username: string;
    password: string;
    email: string;
    phone: string;
}
export interface InitialState {
    isCollapsed: boolean,
    accessToken: string,
    isLight: boolean
    dialogOTP: {
        user: UserType,
        exp: string
    } | null

}
