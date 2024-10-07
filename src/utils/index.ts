export const hightLightByUrl = (menus: any, pathname: any) => {
    for (const menu of menus) {
        if (menu.url === pathname) {
            return menu.key;
        } else if (menu.children) {
            const childLabel: any = hightLightByUrl(menu.children, pathname);
            if (childLabel) {
                return childLabel;
            }
        }
    }
    return null;
};
export const formatMoney = (number: number | undefined) =>
    Number(number)?.toLocaleString("vn", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    });

export const formatSlug = (name: string) => {
    return name.replace(" ", "-").toLowerCase()
}