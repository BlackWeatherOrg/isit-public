import { API } from "@/shared/api/base";

export const patchTasks = async (task_id, TasksData) => {
    try {
        const { data } = await API.patch("tasks/update", TasksData, {
            params: { task_id: task_id },
        });
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                `Ошибка частичного обновления пользователя ${task_id}`
        );
        apiError.response = error.response;
        throw apiError;
    }
};

export const getTasks = async department => {
    try {
        const { data } = await API.get("tasks/get_many", {
            params: { department: department },
        });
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

export const CreateTasks = async TasksData => {
    try {
        const { data } = await API.post("tasks/create", TasksData);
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
export const DeleteTasks = async task_id => {
    try {
        const { data } = await API.delete("tasks/delete", {
            params: { task_id: task_id },
        });
        return data;
    } catch (error) {
        const apiError = new Error(
            error.response?.data?.message ||
                error.response?.data?.detail ||
                "Ошибка удаления задачи"
        );
        apiError.response = error.response;
        throw apiError;
    }
};
