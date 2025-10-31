import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/entities/auth/api";

export const useLogin = () => {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const router = useRouter();

	const loginUser = async (formData) => {
		setIsLoading(true);
		setError(null);

		try {
			const result = await login(formData.email, formData.password);
			router.push("/");
			return result;
		} catch (err) {
			const errorMessage = err.response?.data?.message || err.message || "Произошла ошибка при входе";
			setError(errorMessage);
			throw err;
		} finally {
			setIsLoading(false);
		}
	};

	return {
		login: loginUser,
		isLoading,
		error,
		reset: () => setError(null),
	};
};
