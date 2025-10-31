import { API } from "@/shared/api/base";

export const patchmMachines = async (machinesId, machinesData) => {
	try {
		const { data } = await API.patch("machines/update", machinesData, {
			params: { machine_id: machinesId },
		});
		return data;
	} catch (error) {
		const apiError = new Error(
			error.response?.data?.message ||
				error.response?.data?.detail ||
				`Ошибка частичного обновления пользователя ${machinesId}`
		);
		apiError.response = error.response;
		throw apiError;
	}
};


export const getMachinesById = async (id) => {
	try {
		const { data } = await API.get("machines/get_one", {
			params: { id },
		});
		return data;
	} catch (error) {
		const apiError = new Error(
			error.response?.data?.message || error.response?.data?.detail || `Ошибка получения пользователя с ID ${id}`
		);
		apiError.response = error.response;
		throw apiError;
	}
};

export const getMachines = async () => {
	try {
		const { data } = await API.get("machines/get_many");
		return data;
	} catch (error) {
		const apiError = new Error(
			error.response?.data?.message || error.response?.data?.detail || "Ошибка получения списка пользователей"
		);
		apiError.response = error.response;
		throw apiError;
	}
};

export const CreateMachines = async (machinesData) => {
	try {
		const { data } = await API.post("machines/create", machinesData);
		return data;
	} catch (error) {
		const apiError = new Error(
			error.response?.data?.message || error.response?.data?.detail || "Ошибка получения списка пользователей"
		);
		apiError.response = error.response;
		throw apiError;
	}
};

