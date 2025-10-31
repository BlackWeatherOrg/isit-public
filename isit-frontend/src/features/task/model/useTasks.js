import { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { getCurrentUser } from "@/entities/users/api";
import { getTasks, CreateTasks, patchTasks, DeleteTasks } from "@/entities/todo/index";

export const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userDepartment, setUserDepartment] = useState("");
    const [isCreating, setIsCreating] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [hasDepartment, setHasDepartment] = useState(true);
    const isAdmin = useSelector(state => state.auth.isAdmin);

    const fetchCurrentUser = async () => {
        try {
            const userData = await getCurrentUser();
            const department = userData.department || "";
            setUserDepartment(department);
            setHasDepartment(!!department);
            return department;
        } catch (error) {
            console.error("Ошибка при получении данных пользователя:", error);
            throw error;
        }
    };

    const deleteTask = async taskId => {
        try {
            await DeleteTasks(taskId);
            setTasks(prev => prev.filter(task => task.id !== taskId));
        } catch (error) {
            console.error("Ошибка при удалении задачи:", error);
            setError(error.message);
            throw error;
        }
    };

    const fetchTasks = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            const department = await fetchCurrentUser();
            if (!department) {
                setIsLoading(false);
                return;
            }

            const tasksData = await getTasks(department);
            setTasks(tasksData);
        } catch (error) {
            console.error("Ошибка при получении задач:", error);
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createTask = async taskData => {
        try {
            setIsCreating(true);
            setError(null);
            const taskWithDepartment = {
                ...taskData,
                department: userDepartment,
            };

            const newTask = await CreateTasks(taskWithDepartment);
            setTasks(prev => [...prev, newTask]);
            return newTask;
        } catch (error) {
            console.error("Ошибка при создании задачи:", error);
            setError(error.message);
            throw error;
        } finally {
            setIsCreating(false);
        }
    };

    const updateTask = async (taskId, taskData) => {
        try {
            setIsUpdating(true);
            setError(null);
            const taskWithDepartment = {
                ...taskData,
                department: userDepartment,
            };

            const updatedTask = await patchTasks(taskId, taskWithDepartment);
            setTasks(prev => prev.map(task => (task.id === taskId ? updatedTask : task)));
            return updatedTask;
        } catch (error) {
            console.error("Ошибка при обновлении задачи:", error);
            setError(error.message);
            throw error;
        } finally {
            setIsUpdating(false);
        }
    };

    const moveTask = async (taskId, newColumn) => {
        const previousTasks = [...tasks];
        try {
            const taskToUpdate = tasks.find(task => task.id === taskId);

            if (!taskToUpdate) return;
            setTasks(prev =>
                prev.map(task => (task.id === taskId ? { ...task, column: newColumn } : task))
            );
            await updateTask(taskId, {
                ...taskToUpdate,
                column: newColumn,
            });
        } catch (error) {
            console.error("Ошибка при перемещении задачи:", error);
            setTasks(previousTasks);
            throw error;
        }
    };

    const updateTaskPriority = async (taskId, newPriority) => {
        try {
            const taskToUpdate = tasks.find(task => task.id === taskId);
            if (!taskToUpdate) return;

            await updateTask(taskId, {
                ...taskToUpdate,
                priority: newPriority,
            });
        } catch (error) {
            console.error("Ошибка при обновлении приоритета:", error);
            throw error;
        }
    };

    const updateTaskDeadline = async (taskId, newDeadline) => {
        try {
            const taskToUpdate = tasks.find(task => task.id === taskId);
            if (!taskToUpdate) return;

            await updateTask(taskId, {
                ...taskToUpdate,
                deadline: newDeadline,
            });
        } catch (error) {
            console.error("Ошибка при обновлении дедлайна:", error);
            throw error;
        }
    };

    const getTasksByColumn = () => {
        const columns = {
            Запланировано: [],
            "В работе": [],
            "На проверке": [],
            Готово: [],
        };

        tasks.forEach(task => {
            if (columns[task.column]) {
                columns[task.column].push(task);
            } else {
                columns["Запланировано"].push(task);
            }
        });

        return columns;
    };

    const priorityOptions = [
        { value: "Низкий", label: "Низкий" },
        { value: "Средний", label: "Средний" },
        { value: "Высокий", label: "Высокий" },
        { value: "Критический", label: "Критический" },
    ];

    const columnOptions = [
        { value: "Запланировано", label: "Запланировано" },
        { value: "В работе", label: "В работе" },
        { value: "На проверке", label: "На проверке" },
        { value: "Готово", label: "Готово" },
    ];

    useEffect(() => {
        fetchTasks();
    }, []);

    return {
        tasks,
        userDepartment,
        hasDepartment,
        isLoading,
        error,
        isCreating,
        isUpdating,
        isAdmin,

        getTasksByColumn,

        fetchTasks,
        createTask,
        updateTask,
        moveTask,
        updateTaskPriority,
        updateTaskDeadline,
        deleteTask,

        priorityOptions,
        columnOptions,

        setError,
    };
};
