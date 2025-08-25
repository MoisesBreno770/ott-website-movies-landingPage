import React from 'react';
import IconStar from '../../assets/images/icons/star.svg?react';

type RenderStarsProps = {
    rating: number;
    w?: string;      
    xlW?: string; 
    h?: string;
    xlH?: string;
};

export const RenderStars: React.FC<RenderStarsProps> = ({
    rating,
    w = "w-[18px]",
    xlW = "xl:w-[24px]", 
    h = "h-[18px]",    
    xlH = "xl:h-[24px]",
}) => {
    const fullStars = Math.floor(rating);
    const partialStar = rating % 1;
    const totalStars = 5;
    const stars = [];

    for (let i = 0; i < totalStars; i++) {
        if (i < fullStars) {
            stars.push(
                <IconStar
                    key={`full-${i}`}
                    className={`${w} ${h} ${xlW} ${xlH} text-[#E50000] fill-[#E50000]`}
                />
            );
        } else if (i === fullStars && partialStar > 0) {
            stars.push(
                <div
                    key={`partial-${i}`}
                    className={`relative ${w} ${h} ${xlW} ${xlH}`}
                >
                    <IconStar
                        className={`absolute ${w} ${h} ${xlW} ${xlH} text-[#999999] fill-[#999999] top-0 left-0`}
                    />
                    <IconStar
                        className={`absolute ${w} ${h} ${xlW} ${xlH} text-[#E50000] fill-[#E50000] top-0 left-0`}
                        style={{
                            clipPath: `inset(0 ${100 - partialStar * 100}% 0 0)`
                        }}
                    />
                </div>
            );
        } else {
            stars.push(
                <IconStar
                    key={`empty-${i}`}
                    className={`${w} ${h} ${xlW} ${xlH} text-[#999999] fill-[#999999]`}
                />
            );
        }
    }

    return <div className="flex">{stars}</div>;
};
