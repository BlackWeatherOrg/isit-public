import { API } from "@/shared/api/base";
export const getDepart = async () => {
	try {
		const { data } = await API.get("departments/get_all");
		return data;
	} catch (error) {
		const apiError = new Error(
			error.response?.data?.message || error.response?.data?.detail || "Ошибка получения списка департаментов"
		);
		apiError.response = error.response;
		throw apiError;
	}
};

export const getPos = async () => {
	try {
		const { data } = await API.get("positions/get_all");
		return data;
	} catch (error) {
		const apiError = new Error(
			error.response?.data?.message || error.response?.data?.detail || "Ошибка получения списка позиций"
		);
		apiError.response = error.response;
		throw apiError;
	}
};

export const ChangePass = async (userData) => {
	try {
		const { data } = await API.patch("auth/change_password", userData);
		return data;
	} catch (error) {
		const apiError = new Error(
			error.response?.data?.message || error.response?.data?.detail || `Ошибка при смене пароля}`
		);
		apiError.response = error.response;
		throw apiError;
	}
};
