import { useState } from "react";
import PhoneInput from "react-phone-number-input";
import 'react-phone-number-input/style.css';

type FormData = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    message: string;
    agree: boolean;
};

export const ContactForm = () => {
    const [formData, setFormData] = useState<FormData>({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
        agree: false,
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target;
        const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handlePhoneChange = (value: string | undefined) => {
        setFormData(prev => ({
            ...prev,
            phone: value || ""
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-[#0F0F0F] w-full rounded-[12px] border border-[#262626] h-full p-[1.5rem] xl:p-[3rem] flex flex-col justify-between gap-[50px]"
        >
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-[50px] w-full">
                <div className="flex flex-col space-y-3">
                    <label htmlFor="firstName" className="block text-[18px] font-semibold text-[#FFFFFF]">First Name</label>
                    <input type="text" id="firstName" name="firstName" value={formData.firstName} placeholder="Enter First Name"
                        onChange={handleChange} required
                        className="bg-[#141414] w-full border border-[#262626] rounded-[8px] p-[1.3rem] focus:border-[#262626] outline-none"
                    />
                </div>
                <div className="flex flex-col space-y-3">
                    <label htmlFor="lastName" className="block text-[18px] font-semibold text-[#FFFFFF]">Last Name</label>
                    <input type="text" id="lastName" name="lastName" value={formData.lastName} placeholder="Enter Last Name"
                        onChange={handleChange} required
                        className="bg-[#141414] w-full border border-[#262626] rounded-[8px] p-[1.3rem] focus:border-[#262626] outline-none"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-[50px] w-full">
                <div className="flex flex-col space-y-3">
                    <label htmlFor="email" className="block text-[18px] font-semibold text-[#FFFFFF]">Email</label>
                    <input type="email" id="email" name="email" value={formData.email} placeholder="Enter your Email"
                        onChange={handleChange} required
                        className="bg-[#141414] w-full border border-[#262626] rounded-[8px] p-[1.3rem] focus:border-[#262626] outline-none"
                    />
                </div>
                <div className="flex flex-col space-y-3">
                    <label htmlFor="phone" className="block text-[18px] font-semibold text-[#FFFFFF]">Phone Number</label>
                    <PhoneInput
                        international
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        placeholder="Enter Phone Number"
                        className="phone-wrapper"
                    />

                </div>
            </div>

            <div className="flex flex-col space-y-3">
                <label htmlFor="message" className="block text-[18px] font-semibold text-[#FFFFFF]">Message</label>
                <textarea id="message" name="message" rows={4} value={formData.message} placeholder="Enter your Message"
                    onChange={handleChange} required
                    className="bg-[#141414] resize-none w-full border border-[#262626] rounded-[8px] p-[1.3rem] focus:border-[#262626] outline-none"
                />
            </div>

            <div className="flex xl:flex-row flex-col items-start xl:items-center justify-between gap-[20px]">
                <div className="flex items-center space-x-2">
                    <input
                        type="checkbox"
                        id="agree"
                        name="agree"
                        checked={formData.agree}
                        onChange={handleChange}
                        required
                        className="h-7 w-7 appearance-none bg-[#0F0F0F] text-blue-600 border border-[#262626] rounded-[4px] checked:bg-[#404040]"
                    />
                    <label htmlFor="agree" className="block text-[18px] text-[#999999]">
                        I agree with Terms of Use and Privacy Policy
                    </label>
                </div>
                <button
                    type="submit"
                    className="cursor-pointer w-[100%] xl:w-[173px] h-[63px] flex items-center justify-center bg-[#E50000] text-[#FFFFFF] font-semibold rounded-[8px] text-[18px]"
                >
                    Send Message
                </button>
            </div>
        </form>
    );
};
