export const LAYOUT_WIDTH = 380
export const LAYOUT_DRAWER_WIDTH = 300
export const HEIGHT = 80
export const SERVICE = 'user'
export const OPEN_TIME = 8 * 60
export const CLOSED_TIME = 24 * 60

export enum TYPE_BOOKING {
    FORM_CART = 'form_cart',
    FORM_NOW = 'form_now',
}
export enum StatusAppointment {
    BOOKED = 'booked',
    CONFIRMED = 'confirmed',
    IN_PROGRESS = 'in-progress',
    COMPLETED = 'completed',
    CANCELED = 'canceled',
}
export enum StatusHistoryCut {
    COMPLETED = 'completed',
    CANCELED = 'canceled',
}
export enum PaymentStatus {
    PAID = 'paid',
    UNPAID = 'unpaid',
}
export enum DeliveryStatus {
    PENDING = "pending",
    SHIPPED = "shipped",
    DELIVERED = "delivered",
    CANCELLED = "cancelled",
    FAILED_DELIVERY = "failed-delivery"
}