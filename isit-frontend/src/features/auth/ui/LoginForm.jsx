import { InputField } from "@/shared/ui/auth/InputField";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { PasswordField } from "@/shared/ui/auth/PasswordField";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { useState, useEffect } from "react";
import { useLogin } from "../model/useLogin";

export function LoginForm() {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		rememberMe: true,
	});

	const { login, isLoading, error, reset } = useLogin();

	useEffect(() => {
		if (error) reset();
	}, [formData]);

	const handleInputChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			await login(formData);
		} catch (err) {
			console.error("Login error:", err);
		}
	};

	return (
		<form
			className='space-y-5'
			onSubmit={handleSubmit}>
			<div className='space-y-4'>
				<InputField
					label='Email'
					name='email'
					type='email'
					value={formData.email}
					onChange={handleInputChange}
					placeholder='name@company.com'
					icon={EmailOutlinedIcon}
					required
					disabled={isLoading}
				/>
				<PasswordField
					label='Пароль'
					name='password'
					value={formData.password}
					onChange={handleInputChange}
					placeholder='Введите пароль'
					required
					disabled={isLoading}
				/>
			</div>

			{error && (
				<div className='p-3 rounded-xl bg-red-50 border border-red-200'>
					<p className='text-sm text-red-600'>{error}</p>
				</div>
			)}

			<div className='flex items-center justify-between'>
				<label className='inline-flex cursor-pointer items-center gap-2 text-sm text-slate-600'>
					<input
						type='checkbox'
						name='rememberMe'
						checked={formData.rememberMe}
						onChange={handleInputChange}
						className='h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-200'
						disabled={isLoading}
					/>
					Запомнить меня
				</label>
				<button
					type='button'
					className='text-sm text-slate-500 hover:text-slate-700 disabled:opacity-50'
					disabled={isLoading}>
					Забыли пароль?
				</button>
			</div>

			<MyButton
				type='submit'
				disabled={isLoading}>
				{isLoading ? "Вход..." : "Войти"}
			</MyButton>
		</form>
	);
}
