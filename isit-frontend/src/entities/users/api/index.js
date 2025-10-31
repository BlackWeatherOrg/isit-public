import { API } from "@/shared/api/base";
import { setIsAdmin } from "@/shared/store/slice/authSlice";
import { store } from "@/shared/store";
export const getCurrentUser = async () => {
    try {
        const { data } = await API.get("users/me");
        if (data.role.toLowerCase() === "admin") {
            store.dispatch(setIsAdmin(true));
        }
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                "Ошибка получения данных пользователя"
        );
        apiError.response = error.response;
        throw apiError;
    }
};

export const getUserById = async id => {
    try {
        const { data } = await API.get("users/get_one", {
            params: { id },
        });
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                `Ошибка получения пользователя с ID ${id}`
        );
        apiError.response = error.response;
        throw apiError;
    }
};

export const getUsers = async () => {
    try {
        const { data } = await API.get("users/get_many");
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

export const patchUser = async (userId, userData) => {
    try {
        const { data } = await API.patch("users/update", userData, {
            params: { user_id: userId },
        });
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                `Ошибка частичного обновления пользователя ${userId}`
        );
        apiError.response = error.response;
        throw apiError;
    }
};

export const patchProfile = async (userId, userData) => {
    try {
        const { data } = await API.patch("users/update_self", userData, {
            params: { user_id: userId },
        });
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                `Ошибка частичного обновления пользователя ${userId}`
        );
        apiError.response = error.response;
        throw apiError;
    }
};

export const setUserRole = async userData => {
    try {
        const { data } = await API.patch("users/set_role", userData);
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                "Ошибка изменения роли пользователя"
        );
        apiError.response = error.response;
        throw apiError;
    }
};
