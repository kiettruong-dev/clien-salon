import { URL } from "./url_menu"

export interface MenuItemType {
    key?: string[],
    icon?: React.ReactNode,
    label: string,
    url?: string,
    children?: {
        key: string[],
        icon?: React.ReactNode,
        label: string,
        slug: string,
        url?: string,
    }[]
}
export const items = (): MenuItemType[] => [
    {
        key: ["1"],
        label: "Home",
        url: URL.home,
    },
    {
        key: ["2"],
        label: "Products",
        url: URL.products,

    },
    {
        key: ["3"],
        label: "About",
        url: URL.about,
    },
    {
        key: ["4"],
        label: "Contact",
        url: URL.contact
    },
    {
        key: ["5"],
        label: "Tu van",
        url: URL.predict
    },
]