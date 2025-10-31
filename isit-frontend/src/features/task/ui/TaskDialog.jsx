import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { InputField } from "@/shared/ui/auth/InputField";
import { SelectField } from "@/shared/ui/auth/SelectField";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { useEffect, useState } from "react";
import { getUsers } from "@/entities/users/api";

export const TaskDialog = ({
    isOpen,
    onClose,
    editingTask,
    newTask,
    setNewTask,
    onCreate,
    onUpdate,
    isCreating,
    isUpdating,
    priorityOptions,
    columnOptions,
}) => {
    const [users, setUsers] = useState([]);
    const fetchUsers = async () => {
        try {
            const usersData = await getUsers();
            setUsers(usersData);
        } catch (error) {
            console.error("Ошибка загрузки пользователей:", error);
        }
    };
    useEffect(() => {
        if (isOpen) {
            fetchUsers();
        }
    }, [isOpen]);
    const userOptions = [
        { value: "", label: "— Не назначено —" },
        ...users.map(user => ({
            value: user.id,
            label: `${user.first_name} ${user.last_name}`.trim() || user.email,
        })),
    ];
    const handleTitleChange = e => {
        const value = e.target.value.slice(0, 75);
        setNewTask({ ...newTask, title: value });
    };

    const handleDescriptionChange = e => {
        const value = e.target.value.slice(0, 200);
        setNewTask({ ...newTask, description: value });
    };

    return (
        <Dialog
            open={isOpen}
            onClose={onClose}
            maxWidth='sm'
            fullWidth>
            <DialogTitle className='text-slate-900'>
                {editingTask ? "Редактировать задачу" : "Новая задача"}
            </DialogTitle>
            <DialogContent>
                <div className='space-y-4 mt-4'>
                    <InputField
                        size='lg'
                        label='Название задачи'
                        value={newTask.title}
                        onChange={handleTitleChange}
                        placeholder='Введите название задачи (макс. 75 символов)'
                        required
                        maxLength={75}
                        req={true}
                    />
                    <div className='text-xs text-slate-500 text-right'>
                        {newTask.title.length}/75 символов
                    </div>

                    <InputField
                        size='lg'
                        label='Описание'
                        value={newTask.description}
                        onChange={handleDescriptionChange}
                        placeholder='Введите описание задачи (макс. 200 символов)'
                        multiline
                        rows={3}
                        maxLength={200}
                    />
                    <div className='text-xs text-slate-500 text-right'>
                        {newTask.description.length}/200 символов
                    </div>

                    <SelectField
                        size='lg'
                        label='Приоритет'
                        value={newTask.priority}
                        onChange={e => setNewTask({ ...newTask, priority: e.target.value })}
                        options={priorityOptions}
                    />

                    <InputField
                        size='lg'
                        label='Дедлайн'
                        type='date'
                        value={newTask.deadline}
                        onChange={e => setNewTask({ ...newTask, deadline: e.target.value })}
                        icon={CalendarTodayIcon}
                    />

                    <SelectField
                        size='lg'
                        label='Исполнитель'
                        value={newTask.assignee_id || ""}
                        onChange={e => setNewTask({ ...newTask, assignee_id: e.target.value })}
                        options={userOptions}
                    />
                </div>
            </DialogContent>
            <DialogActions className='p-6'>
                <MyButton
                    variant='ghost'
                    onClick={onClose}
                    className='!w-auto'>
                    Отмена
                </MyButton>
                <MyButton
                    onClick={editingTask ? onUpdate : onCreate}
                    className='!w-auto'
                    disabled={!newTask.title.trim() || isCreating || isUpdating}>
                    {editingTask
                        ? isUpdating
                            ? "Сохранение..."
                            : "Сохранить"
                        : isCreating
                        ? "Создание..."
                        : "Создать"}
                </MyButton>
            </DialogActions>
        </Dialog>
    );
};
