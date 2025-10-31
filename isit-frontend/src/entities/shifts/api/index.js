import { API } from "@/shared/api/base";
export const patchShift = async (shift_id, shiftData) => {
    try {
        const { data } = await API.patch("shifts/update", shiftData, {
            params: { shift_id: shift_id },
        });
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                `Ошибка частичного обновления смены ${shift_id}`
        );
        apiError.response = error.response;
        throw apiError;
    }
};

export const CreateShift = async shiftData => {
    try {
        const { data } = await API.post("shifts/create", shiftData);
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



export const getShifts = async() => {
    try {
        const { data } = await API.get("shifts/get_many");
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