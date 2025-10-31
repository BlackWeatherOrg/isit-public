import { API } from "@/shared/api/base";

export const patchMaterials = async (material_id, materialsData) => {
    try {
        const { data } = await API.patch("materials/update", materialsData, {
            params: { material_id: material_id },
        });
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                `Ошибка частичного обновления пользователя ${material_id}`
        );
        apiError.response = error.response;
        throw apiError;
    }
};

export const getMaterials = async () => {
    try {
        const { data } = await API.get("materials/get_many");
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

export const getUnitsMaterials = async () => {
    try {
        const { data } = await API.get("materials/get_units");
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
        const { data } = await API.post("materials/create", materialsData);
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
