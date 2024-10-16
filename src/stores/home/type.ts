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
    priceMax: number,
    priceMin: number,
    listProduct: ProductType[]
    appointment: string,
    barberSkill: BarberType[]
}