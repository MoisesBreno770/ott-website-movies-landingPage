interface DescriptionMovieDetailsProps {
    description: string;
}

export const DescriptionMovieDetails = ({ description }: DescriptionMovieDetailsProps) => {
    return (
        <article className="bg-[#1A1A1A] border border-[#262626] rounded-[12px] p-[1.5rem] xl:p-[3.2rem] flex flex-col space-y-2">
            <p className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#999999]">Description</p>
            <p className="text-[14px] sm:text-[16px] xl:text-[18px] font-medium text-[#ffffff]">{description}</p>
        </article> 
    );
}