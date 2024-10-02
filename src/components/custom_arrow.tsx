import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

interface CustomArrowProps {
    onClick?: () => void,
    type: string,
}
export const CustomArrow: React.FC<CustomArrowProps> = ({ onClick, type }) => {
    return (
        <div
            className={`absolute text-[#005C78] ${type === 'next' ? 'right-1' : 'left-1'} top-1/2 translate-y-[-50%] cursor-pointer z-[1]`}
            onClick={onClick}
        >
            {
                type === 'next' ?
                    <IoIosArrowForward size={30} /> :
                    <IoIosArrowBack size={30} />
            }
        </div>
    );
};