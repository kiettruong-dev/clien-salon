import { GetProp, UploadProps } from "antd";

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

// export const generateTimeSlots = (startHour: number, endHour: number, intervalMinutes: number) => {
//     const timeSlots = [];
//     const currentTime = new Date();

//     currentTime.setHours(startHour, 0, 0, 0); // Bắt đầu từ 8h sáng
//     const endTime = new Date();
//     endTime.setHours(endHour, 0, 0, 0); // Kết thúc lúc 9h tối

//     while (currentTime < endTime) {
//         const hours = currentTime.getHours();
//         const minutes = currentTime.getMinutes().toString().padStart(2, '0');
//         timeSlots.push(`${hours}:${minutes}`);
//         currentTime.setMinutes(currentTime.getMinutes() + intervalMinutes); // Tăng 30 phút
//     }

//     return timeSlots;
// }
export const generateTimeSlots = (start: number, end: number) => {
    const slots = [];
    let currentTime = start;

    while (currentTime <= end) {
        const hours = Math.floor(currentTime / 60);
        const minutes = currentTime % 60;
        slots.push(
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
        );
        currentTime += 30;
    }

    return slots;
};

export const convertMinutesToHours = (totalMinutes: number): string => {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');

    return `${formattedHours}h:${formattedMinutes}m`;
};
type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];
export const getBase64 = (file: FileType): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = (error) => reject(error);
    });