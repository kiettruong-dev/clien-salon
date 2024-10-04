import type { ThemeConfig } from "antd";
export const themeLight: ThemeConfig = {
    token: {
        fontFamily: 'sans-serif'
    },
    components: {
        Menu: {
            horizontalItemSelectedColor: '#E88D67',
            fontSize: 18,
            itemSelectedBg: '#fae7dd',
            itemSelectedColor: '#E88D67',
        }
    }
}

