import { API } from "@/shared/api/base";

export const getManyDash = async () => {
	try {
		const { data } = await API.get("dashboards/get_all");
		return data;
	} catch (error) {
		const apiError = new Error(
			error.response?.data?.message || error.response?.data?.detail || "Ошибка получения дашбордов"
		);
		apiError.response = error.response;
		throw apiError;
	}
};
