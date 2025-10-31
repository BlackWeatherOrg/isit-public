import { login, registration } from "@/entities/auth/api";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const useRegistration = () => {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const [message, setMessage] = useState(null);
	const router = useRouter();

	const register = async (formData) => {
		setIsLoading(true);
		setError(null);
		setMessage(null);

		try {
			if (formData.password !== formData.confirmPassword) {
				throw new Error("Пароли не совпадают");
			}

			if (!formData.agreement) {
				throw new Error("Необходимо согласие на обработку персональных данных");
			}

			const registrationData = {
				email: formData.email,
				password: formData.password,
				first_name: formData.firstName,
				last_name: formData.lastName,
				middle_name: formData.middleName,
				telephone: formData.telephone,
			};

			const result = await registration(registrationData);
			await login(formData.email, formData.password);
			router.push("/");
			setMessage(result);
			return result;
		} catch (err) {
			const errorMessage =
				err.response?.data?.message || err.response?.data?.detail || err.message || "Произошла ошибка при регистрации";
			setError(errorMessage);
			throw err;
		} finally {
			setIsLoading(false);
		}
	};

	return {
		register,
		isLoading,
		error,
		message,
		reset: () => {
			setError(null);
			setMessage(null);
		},
	};
};
