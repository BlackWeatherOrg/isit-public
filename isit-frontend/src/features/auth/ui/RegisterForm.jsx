import { CustomCheckbox } from "@/shared/ui/auth/Checkbox";
import { InputField } from "@/shared/ui/auth/InputField";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { PasswordField } from "@/shared/ui/auth/PasswordField";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import { useState, useEffect } from "react";
import { useRegistration } from "../model/useRegistration";

export function RegisterForm() {
    const [agreementChecked, setAgreementChecked] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        middleName: "",
        telephone: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const { register, isLoading, error, message, reset } = useRegistration();
    useEffect(() => {
        if (error) reset();
    }, [formData]);

    const handleInputChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        console.log("Form submitted");

        try {
            await register({
                ...formData,
                agreement: agreementChecked,
            });
            setFormData({
                firstName: "",
                lastName: "",
                middleName: "",
                telephone: "",
                email: "",
                password: "",
                confirmPassword: "",
            });
            setAgreementChecked(false);
        } catch (err) {
            console.error("Registration error:", err);
        }
    };

    return (
        <form
            className='space-y-6'
            onSubmit={handleSubmit}>
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                <InputField
                    size='lg'
                    label='Фамилия'
                    name='lastName'
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder='Иванов'
                    icon={PersonOutlineIcon}
                    required
                    disabled={isLoading}
                />
                <InputField
                    size='lg'
                    label='Имя'
                    name='firstName'
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder='Иван'
                    icon={PersonOutlineIcon}
                    required
                    disabled={isLoading}
                />
                <InputField
                    size='lg'
                    label='Отчество'
                    name='middleName'
                    value={formData.middleName}
                    onChange={handleInputChange}
                    placeholder='Иванович'
                    icon={PersonOutlineIcon}
                    className='sm:col-span-2'
                    disabled={isLoading}
                />
                <InputField
                    size='lg'
                    label='Телефон'
                    name='telephone'
                    type='tel'
                    value={formData.telephone}
                    onChange={handleInputChange}
                    placeholder='+7 (999) 123-45-67'
                    icon={PhoneIphoneOutlinedIcon}
                    className='sm:col-span-2'
                    required
                    disabled={isLoading}
                />
                <InputField
                    size='lg'
                    label='Email'
                    name='email'
                    type='email'
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder='name@company.com'
                    icon={EmailOutlinedIcon}
                    className='sm:col-span-2'
                    required
                    disabled={isLoading}
                />
                <PasswordField
                    size='lg'
                    label='Пароль'
                    name='password'
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder='Придумайте пароль'
                    className='sm:col-span-2'
                    required
                    disabled={isLoading}
                />
                <PasswordField
                    size='lg'
                    label='Подтверждение пароля'
                    name='confirmPassword'
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder='Повторите пароль'
                    className='sm:col-span-2'
                    required
                    disabled={isLoading}
                />
            </div>

            {error && (
                <div className='p-3 rounded-xl bg-red-50 border border-red-200'>
                    <p className='text-sm text-red-600'>{error}</p>
                </div>
            )}

            {message && (
                <div className='p-3 rounded-xl bg-green-50 border border-green-200'>
                    <p className='text-sm text-green-600'>{message}</p>
                </div>
            )}

            <div className='flex items-start gap-3 p-3 rounded-xl bg-slate-50/50 border border-slate-200/70'>
                <CustomCheckbox
                    checked={agreementChecked}
                    onChange={() => setAgreementChecked(!agreementChecked)}
                    disabled={isLoading}
                />
                <label className='text-sm text-slate-600 cursor-pointer'>
                    Я соглашаюсь на{" "}
                    <button
                        type='button'
                        className='text-blue-600 hover:text-blue-800 underline focus:outline-none cursor-pointer'
                        onClick={() => window.open("/privacy", "_blank")}>
                        обработку моих персональных данных
                    </button>
                    ...
                </label>
            </div>

            <div className='space-y-3 sm:flex sm:items-center sm:gap-3 sm:space-y-0'>
                <MyButton
                    type='submit'
                    size='lg'
                    className='sm:flex-1'
                    disabled={isLoading}>
                    {isLoading ? "Регистрация..." : "Создать аккаунт"}
                </MyButton>
            </div>
        </form>
    );
}
