"use client";
import { DragDropContext } from "@hello-pangea/dnd";
import AddIcon from "@mui/icons-material/Add";

import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { MyButton } from "@/shared/ui/auth/MyButton";

import { useTasks } from "@/features/task/model/useTasks";
import { useTaskDialog } from "@/features/task/model/useTaskDialog";
import { useTaskTransform } from "@/features/task/model/useTaskTransform";
import { useTaskDragAndDrop } from "@/features/task/model/useTaskDragAndDrop";
import { columns, getPriorityColor, getPriorityText } from "@/features/task/model/constants";
import { Column } from "@/features/task/ui/Column";
import { TaskDialog } from "@/features/task/ui/TaskDialog";
export default function TodoPage() {
    const {
        userDepartment,
        hasDepartment,
        isLoading,
        error,
        isCreating,
        isUpdating,
        getTasksByColumn,
        createTask,
        updateTask,
        moveTask,
        deleteTask,
        priorityOptions,
        columnOptions,
        fetchTasks,
    } = useTasks();

    const {
        isDialogOpen,
        editingTask,
        newTask,
        setNewTask,
        openCreateDialog,
        closeDialog,
        handleEditTask,
    } = useTaskDialog();

    const transformTasksForUI = useTaskTransform(getTasksByColumn);
    const tasksForUI = transformTasksForUI();
    const handleDragEnd = useTaskDragAndDrop(moveTask);

    const handleCreateTask = async () => {
        if (!newTask.title.trim()) return;

        try {
            const taskData = {
                title: newTask.title,
                description: newTask.description,
                column: newTask.column,
                priority: newTask.priority,
                deadline: newTask.deadline ? new Date(newTask.deadline).toISOString() : null,
                assignee_id: newTask.assignee_id || null,
            };

            await createTask(taskData);
            closeDialog();
        } catch (error) {
            console.error("Ошибка при создании задачи:", error);
        }
    };

    const handleUpdateTask = async () => {
        if (!newTask.title.trim()) return;

        try {
            const taskData = {
                title: newTask.title,
                description: newTask.description,
                column: newTask.column,
                priority: newTask.priority,
                deadline: newTask.deadline ? new Date(newTask.deadline).toISOString() : null,
                assignee_id: newTask.assignee_id || null,
            };

            await updateTask(editingTask.id, taskData);
            closeDialog();
        } catch (error) {
            console.error("Ошибка при обновлении задачи:", error);
        }
    };

    const handleDeleteTask = async (taskId, columnId) => {
        if (confirm("Вы уверены, что хотите удалить эту задачу?")) {
            try {
                await deleteTask(taskId);
            } catch (error) {
                console.error("Ошибка при удалении задачи:", error);
            }
        }
    };

    if (isLoading) {
        return (
            <ProtectedRoute>
                <div className='min-h-[calc(100vh-64px)] bg-slate-50/30 flex items-center justify-center'>
                    <div className='animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900'></div>
                </div>
            </ProtectedRoute>
        );
    }

    if (!hasDepartment) {
        return (
            <ProtectedRoute>
                <div className='min-h-[calc(100vh-64px)] bg-slate-50/30'>
                    <div className='mx-auto max-w-7xl p-6'>
                        <div className='flex flex-col items-center justify-center min-h-[400px] text-center'>
                            <div className='bg-yellow-50 border border-yellow-200 rounded-xl p-8 max-w-md'>
                                <h2 className='text-xl font-semibold text-yellow-800 mb-4'>
                                    Ожидание распределения в отдел
                                </h2>
                                <p className='text-yellow-700 mb-4'>
                                    Для доступа к задачам необходимо быть распределенным в отдел.
                                    Обратитесь к администратору для получения доступа.
                                </p>
                                <p className='text-sm text-yellow-600'>
                                    Текущий статус:{" "}
                                    <span className='font-medium'>Не распределен</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute>
            <div className='min-h-[calc(100vh-64px)] bg-slate-50/30'>
                <div className='mx-auto max-w-7xl p-6'>
                    <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                        <div>
                            <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
                                Задачи сотрудников
                            </h1>
                            <p className='mt-1 text-sm text-slate-600'>
                                Отдел: {userDepartment} • Управление задачами производственного
                                процесса
                            </p>
                        </div>

                        <MyButton
                            size='md'
                            onClick={openCreateDialog}
                            className='!w-auto'
                            disabled={isCreating}>
                            <AddIcon fontSize='small' />
                            Новая задача
                        </MyButton>
                    </div>

                    {error && (
                        <div className='mb-6 p-4 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>Ошибка: {error}</p>
                            <button
                                onClick={fetchTasks}
                                className='mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm'>
                                Попробовать снова
                            </button>
                        </div>
                    )}

                    <DragDropContext onDragEnd={handleDragEnd}>
                        <div className='grid grid-cols-1 gap-6 lg:grid-cols-4'>
                            {Object.entries(columns).map(([columnId, column]) => (
                                <Column
                                    key={columnId}
                                    columnId={columnId}
                                    column={column}
                                    tasks={tasksForUI[columnId]}
                                    onEdit={handleEditTask}
                                    onDelete={handleDeleteTask}
                                    isUpdating={isUpdating}
                                    getPriorityColor={getPriorityColor}
                                    getPriorityText={getPriorityText}
                                />
                            ))}
                        </div>
                    </DragDropContext>

                    <TaskDialog
                        isOpen={isDialogOpen}
                        onClose={closeDialog}
                        editingTask={editingTask}
                        newTask={newTask}
                        setNewTask={setNewTask}
                        onCreate={handleCreateTask}
                        onUpdate={handleUpdateTask}
                        isCreating={isCreating}
                        isUpdating={isUpdating}
                        priorityOptions={priorityOptions}
                        columnOptions={columnOptions}
                    />
                </div>
            </div>
        </ProtectedRoute>
    );
}
