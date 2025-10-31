import { API } from "@/shared/api/base";

export const patchMaterials = async (request_id, materialsData) => {
    try {
        const { data } = await API.patch("material_requests/update", materialsData, {
            params: { request_id: request_id },
        });
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                `Ошибка частичного обновления пользователя ${request_id}`
        );
        apiError.response = error.response;
        throw apiError;
    }
};

export const getRequest = async () => {
    try {
        const { data } = await API.get("material_requests/get_many");
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                "Ошибка получения списка пользователей"
        );
        apiError.response = error.response;
        throw apiError;
    }
};

export const CreateMaterials = async materialsData => {
    try {
        const { data } = await API.post("material_requests/create", materialsData);
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                "Ошибка получения списка пользователей"
        );
        apiError.response = error.response;
        throw apiError;
    }
};
