import imgSupport from '../../assets/images/img-support.png';
import { ContactForm } from '../Form/ContactForm';

export const WelcomeSupportForm = () => {
    return (
        <section className="flex flex-col xl:flex-row items-center justify-between overflow-x-hidden gap-[80px] mb-[5rem]">
            <article className='flex flex-col space-y-5 justify-between w-full xl:w-auto xl:basis-[60%]'>
                <p className='text-[28px] sm:text-[38px] xl:text-[48px] font-bold text-[#FFFFFF]'>Welcome to our support page!</p>
                <p className='text-[14px] sm:text-[16px] xl:text-[18px] text-[#999999]'>We're here to help you with any problems you may be having with our product.</p>
                <img src={imgSupport} alt="Img Support" className='h-[477px] w-[100%]'/>
            </article>

            <ContactForm/>
        </section>
    )
}