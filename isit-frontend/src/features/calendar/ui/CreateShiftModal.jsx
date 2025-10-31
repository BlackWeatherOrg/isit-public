"use client";
import { useState, useEffect } from "react";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { InputField } from "@/shared/ui/auth/InputField";
import { SelectField } from "@/shared/ui/auth/SelectField";
import { getUsers } from "@/entities/users/api";
import { getMachines } from "@/entities/machines";
import { CreateShift } from "@/entities/shifts/api";
import { MultiSelect } from "./MultiSelect";

const CreateShiftModal = ({ isOpen, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        start_time: "",
        end_time: "",
        production_plan: "",
        shift_type: "",
        type: "", 
        repeat_day: "", 
        repeat_until: "", 
        target_quantity: "",
        factual_quantity: "0",
        supervisor_id: "",
        executor_ids: [],
        machine_ids: [],
    });

    const [isRepeat, setIsRepeat] = useState(false); 

    const [users, setUsers] = useState([]);
    const [machines, setMachines] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const shiftTypeOptions = [
        { value: "Утренняя", label: "Утренняя" },
        { value: "Дневная", label: "Дневная" },
        { value: "Вечерняя", label: "Вечерняя" },
        { value: "Ночная", label: "Ночная" },
    ];

    useEffect(() => {
        if (isOpen) {
            fetchUsers();
            fetchMachines();
        }
    }, [isOpen]);

    const fetchUsers = async () => {
        try {
            const usersData = await getUsers();
            setUsers(usersData || []);
        } catch (err) {
            console.error("Ошибка загрузки пользователей:", err);
            setError("Не удалось загрузить список пользователей");
        }
    };

    const fetchMachines = async () => {
        try {
            const machinesData = await getMachines();
            setMachines(machinesData || []);
        } catch (err) {
            console.error("Ошибка загрузки оборудования:", err);
            setError("Не удалось загрузить список оборудования");
        }
    };

    const handleChange = e => {
        const { name, value, type, checked } = e.target;
        if (type === "checkbox") {
            setIsRepeat(checked);
            if (!checked) {
                setFormData(prev => ({ ...prev, repeat_day: "", repeat_until: "" }));
            }
            return;
        }
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleExecutorChange = selectedIds => {
        setFormData(prev => ({
            ...prev,
            executor_ids: selectedIds,
        }));
    };

    const handleMachineChange = selectedIds => {
        setFormData(prev => ({
            ...prev,
            machine_ids: selectedIds,
        }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const base = {
                ...formData,
                target_quantity: parseInt(formData.target_quantity) || 0,
                factual_quantity: parseInt(formData.factual_quantity) || 0,
                start_time: formData.start_time ? new Date(formData.start_time).toISOString() : "",
                end_time: formData.end_time ? new Date(formData.end_time).toISOString() : "",
            };

            if (!isRepeat) {
                delete base.repeat_day;
                delete base.repeat_until;
            }

            await CreateShift(base);
            onSuccess && onSuccess();
            setFormData({
                name: "",
                description: "",
                start_time: "",
                end_time: "",
                production_plan: "",
                type: "",
                repeat_day: "",
                repeat_until: "",
                shift_type: "",
                target_quantity: "",
                factual_quantity: "0",
                supervisor_id: "",
                executor_ids: [],
                machine_ids: [],
            });
            setIsRepeat(false);
        } catch (err) {
            console.error("Ошибка создания смены:", err);
            setError(err.message || "Ошибка при создании смены");
        } finally {
            setIsLoading(false);
        }
    };

    const supervisorOptions = users.map(user => ({
        value: user.id,
        label: `${user.first_name} ${user.last_name}`.trim() || user.email,
    }));

    const executorOptions = users.map(user => ({
        value: user.id,
        label: `${user.first_name} ${user.last_name}`.trim() || user.email,
    }));

    const machineOptions = machines.map(machine => ({
        value: machine.id,
        label: `${machine.name} (${machine.model})`,
    }));

    const productionTypeOptions = [
        { value: "Добывающая", label: "Добывающая" },
        { value: "Перерабатывающая", label: "Перерабатывающая" },
        { value: "Корпоративная", label: "Корпоративная" },
        { value: "Дежурная", label: "Дежурная" },
    ];

    const repeatDayOptions = [
        { value: "Пн", label: "Пн" },
        { value: "Вт", label: "Вт" },
        { value: "Ср", label: "Ср" },
        { value: "Чт", label: "Чт" },
        { value: "Пт", label: "Пт" },
    ];

    if (!isOpen) return null;

    return (
        <div className='fixed inset-0 z-80 bg-black/50 transition-opacity ease-in-out flex items-center justify-center p-4'>
            <div className='bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
                <h2 className='text-2xl font-bold text-slate-900 mb-6'>Создать смену</h2>

                {error && (
                    <div className='mb-4 p-3 rounded-lg bg-red-50 border border-red-200'>
                        <p className='text-sm text-red-600'>{error}</p>
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    className='space-y-6'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <InputField
                            label='Название смены'
                            value={formData.name}
                            onChange={handleChange}
                            name='name'
                            placeholder='Введите название смены'
                            required
                        />

                        <SelectField
                            label='Тип смены'
                            value={formData.type}
                            onChange={handleChange}
                            name='type'
                            options={productionTypeOptions}
                            required
                        />

                        <InputField
                            label='Дата начала'
                            type='date'
                            value={formData.start_time}
                            onChange={handleChange}
                            name='start_time'
                            required
                        />

                        <InputField
                            label='Дата окончания'
                            type='date'
                            value={formData.end_time}
                            onChange={handleChange}
                            name='end_time'
                            required
                        />

                        <InputField
                            label='План производства'
                            value={formData.production_plan}
                            onChange={handleChange}
                            name='production_plan'
                            placeholder='Описание плана'
                        />

                        <InputField
                            label='Целевое количество'
                            type='number'
                            value={formData.target_quantity}
                            onChange={handleChange}
                            name='target_quantity'
                            placeholder='0'
                        />

                        <SelectField
                            label='Тип смены (по времени)'
                            value={formData.shift_type}
                            onChange={handleChange}
                            name='shift_type'
                            options={shiftTypeOptions}
                        />

                        <InputField
                            label='Фактическое количество'
                            type='number'
                            value={formData.factual_quantity}
                            onChange={handleChange}
                            name='factual_quantity'
                            placeholder='0'
                            disabled={true}
                        />

                        <SelectField
                            label='Руководитель смены'
                            value={formData.supervisor_id}
                            onChange={handleChange}
                            name='supervisor_id'
                            options={supervisorOptions}
                            required
                        />
                    </div>

                    <div className='flex items-center gap-3 mt-2'>
                        <input
                            id='repeat'
                            type='checkbox'
                            name='repeat'
                            checked={isRepeat}
                            onChange={handleChange}
                            className='h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500'
                        />
                        <label
                            htmlFor='repeat'
                            className='text-sm font-medium text-slate-800'>
                            Дублировать смены
                        </label>
                    </div>

                    {isRepeat && (
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <SelectField
                                label='День недели'
                                value={formData.repeat_day}
                                onChange={handleChange}
                                name='repeat_day'
                                options={repeatDayOptions}
                            />

                            <InputField
                                label='Повторять до'
                                type='date'
                                value={formData.repeat_until}
                                onChange={handleChange}
                                name='repeat_until'
                                placeholder='2025-10-30'
                            />
                        </div>
                    )}

                    <div>
                        <label className='block text-sm font-medium text-slate-700 mb-2'>
                            Исполнители *
                        </label>
                        <MultiSelect
                            options={executorOptions}
                            selectedValues={formData.executor_ids}
                            onChange={handleExecutorChange}
                            placeholder='Выберите исполнителей...'
                        />
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-slate-700 mb-2'>
                            Оборудование
                        </label>
                        <MultiSelect
                            options={machineOptions}
                            selectedValues={formData.machine_ids}
                            onChange={handleMachineChange}
                            placeholder='Выберите оборудование...'
                        />
                    </div>

                    <InputField
                        label='Описание смены'
                        value={formData.description}
                        onChange={handleChange}
                        name='description'
                        multiline
                        rows={3}
                        placeholder='Подробное описание смены...'
                    />

                    <div className='flex gap-3 justify-end pt-4 border-top border-slate-200'>
                        <MyButton
                            type='button'
                            variant='ghost'
                            onClick={onClose}
                            disabled={isLoading}
                            className='!w-auto min-w-[100px]'>
                            Отмена
                        </MyButton>
                        <MyButton
                            type='submit'
                            disabled={isLoading}
                            className='!w-auto min-w-[120px]'>
                            {isLoading ? "Создание..." : "Создать смену"}
                        </MyButton>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateShiftModal;
