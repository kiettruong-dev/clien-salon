
export const URL = {
    notFound: "not-found",
    login: "/login",
    register: "/register",

    home: "/",

    services: '/services/:slug/:categoryId',
    servicesDetail: '/service/:slug/:serviceId',

    products: '/products',
    productDetail: '/products/:slug/:productId',

    manager: '/manager/:userId',
    booking: '/booking',
    cartService: '/cart-service',
    cartProduct: '/cart-product',
    summaryService: '/service-summary',
    placeOrder: '/place-order',
    payment: '/payment/:orderId',

    about: '/about',
    contact: '/contact',
    predict: '/predict'
}