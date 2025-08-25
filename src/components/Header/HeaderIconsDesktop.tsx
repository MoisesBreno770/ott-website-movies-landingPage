import IconSearch from '../../assets/images/icons/search.svg?react';
import IconNotification from '../../assets/images/icons/notification.svg?react';

export const HeaderIconsDesktop = () => {
    return (
        <div className="xl:flex items-center space-x-5 hidden">
            <IconSearch className="cursor-pointer w-[25.5px] h-[25.5px]" />
            <IconNotification className="cursor-pointer w-[25.5px] h-[25.5px]" />
        </div>
    )
}