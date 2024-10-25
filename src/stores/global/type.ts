export enum LOGIN_TYPE {
    APP = 'app',
    GOOGLE = 'google',
}

export interface UserType {
    username: string;
    password: string;
    email: string;
    phone: string;
}
export interface UserRecordType {
    _id: string;
    username: string;
    password: string;
    avatar: string;
    email: string;
    phone: string;
    roles: string;
    points: number;
    status: string;
    createdAt: string;
    loginType: string;
}
export interface InitialState {
    isCollapsed: boolean,
    accessToken: string,
    isLight: boolean
    dialogOTP: {
        user: UserType,
        exp: string
    } | null
    userInfo: UserRecordType | null
    dialogUpdatePass: UserRecordType | null,
    managerAccKey: number

}
