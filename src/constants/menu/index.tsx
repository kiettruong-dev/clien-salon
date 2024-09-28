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
        label: "Services",
        url: URL.services,
        children: [
            {
                key: ['2.1'],
                label: 'Hair cut',
                url: URL.serviceSub,
            },
            {
                key: ['2.2'],
                label: 'Nhuom',
                url: URL.serviceSub,
            },
            {
                key: ['2.3'],
                label: 'Uon',
                url: URL.serviceSub,
            },
        ]
    },
    {
        key: ["3"],
        label: "Products",
        url: URL.products,
        children: [
            {
                key: ['3.1'],
                label: 'Wax',
                url: URL.productSub,
            },
            {
                key: ['3.2'],
                label: 'Duong toc',
                url: URL.productSub,
            },
        ],

    },
    {
        key: ["4"],
        label: "About",
        url: URL.about,
    },
    {
        key: ["5"],
        label: "Contact",
        url: URL.contact
    },
    {
        key: ["5"],
        label: "Tu van",
        url: URL.predict
    },
]