import { DeliveryStatus, PaymentStatus } from "../../constants";
import { UserRecordType, UserType } from "../global/type";

export enum Status {
    ACTIVE = 'active',
    INACTIVATE = 'inactivate'
}

export interface PriceRange {
    min: number,
    max: number
}
export interface CategoryType {
    _id: string,
    name: string,
    images: string,
    status: Status,
    createdAt: string,
    updatedAt: string,
}

export interface BarberType {
    _id: string,
    avatar: string,
    username: string,
    email: string,
    phone: string,
    gender: string,
    skill: string[],
    roles: string,
    ratings: number,
    status: Status,
    createdAt: string,
    updatedAt: string,
}

export interface RatingType {
    _id: string,
    name: string,
    star: number,
    content: string,
    createdAt: string
}
export interface ServiceType {
    _id: string;
    name: string;
    category: CategoryType;
    type: CategoryType;
    duration: number;
    price: number;
    discountedPrice: number;
    discount: number;
    description: string;
    images: string[];
    ratings: number;
    ratingArr: Array<object>
    status: Status;
    barbers: [
        {
            _id: string,
            name: string
        }
    ];
    customer: number;
    endDate: string | null;
    createdAt: string;
    updatedAt: string;

}
export interface ProductType {
    _id: string,
    name: string,
    brand: string,
    category: CategoryType,
    price: number,
    discountedPrice: number,
    discount: number,
    description: string,
    images: string[],
    totalRatings: number,
    status: Status,
    stock: number,
    sold: number,
    endDate: string,
    ratings: RatingType[],
    createdAt: string,
    updatedAt: string,
}
export interface ProductTop {
    topProducts: ProductType[];
    discountProducts: ProductType[];
}

export interface CardServiceType {
    totalItem: number
    totalPrice: number,
    totalDuration: number,
    services: ServiceType[]
}
export interface CardProductType {
    totalItem: number
    totalPrice: number,
    calculatorPrice: number,
    feeShip: number,
    products: [{
        product: ProductType | null,
        quantity: number
    }]
}

export interface AppointmentType {
    _id: string;
    user: UserRecordType;
    barber: BarberType;
    services: ServiceType[];
    price: number;
    status: string;
    endDate: string;
    startDate: string;
    duration: number;
    date: string;
    time: string;
}

export interface HistoryCutType {
    _id: string;
    user: UserRecordType;
    barber: BarberType;
    services: [{
        _id: string,
        name: string,
        price: number
    }];
    price: number;
    status: string;
    reason: string;
    duration: number;
    paymentMethod: string;
    images: string[];
    createdAt: string;
}

export interface OrderType {
    _id: string,
    products: [
        {
            product: ProductType,
            quantity: number
        }
    ],
    price: number,
    shippingFee: number,
    paymentStatus: PaymentStatus,
    deliveryStatus: DeliveryStatus,
    createdAt: string,
    date: string,
    shippingInfo: {
        name: string;
        phone: string;
        address: string;
        commune: string;
        district: string;
        city: string;
    };
    user: UserType,
}
export interface DetailOrderType {
    data: OrderType | null,
    message: string
}
export interface HairStyleItem {
    _id: string,
    name: string,
    image: string,
    shape: string,
    code: number,
    createdAt: Date,
    updatedAt: Date,
}
export interface HairColorItem {
    _id: string,
    name: string,
    image: string,
    color: string,
    createdAt: Date,
    updatedAt: Date,
}
export interface InitialState {
    isLoading: boolean;
    idCategory: string;
    categoryService: CategoryType[];
    categoryProduct: CategoryType[];
    topBarber: BarberType[];
    topRateProduct: ProductType[],
    topDiscountProduct: ProductType[],
    detailProduct: ProductType | null,
    detailService: ServiceType | null,
    listServiceByCategory: ServiceType[]
    total: number
    totalListHairShape: number
    totalListHairColor: number
    priceMax: number,
    priceMin: number,
    listProduct: ProductType[]
    appointment: string,
    barberSkill: BarberType[],
    appointmentBarber: AppointmentType[]
    appointmentUser: AppointmentType[]
    cardService: CardServiceType | null,
    cardProduct: CardProductType | null,
    skip: number;
    limit: number;
    dialogDetailHistoryCut: string
    dialogDetailOrder: string
    dialogOrder: string
    dialogOrderFailed: string
    historyCut: HistoryCutType[]
    listOrder: OrderType[]
    detailHistoryCut: HistoryCutType | null,
    detailPlaceOrder: OrderType | null,
    detailOrder: DetailOrderType | null,
    isFailed: string
    listHairShape: HairStyleItem[];
    listHairColor: HairColorItem[];
}