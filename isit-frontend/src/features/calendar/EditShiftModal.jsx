"use client";
import { useEffect, useMemo, useState } from "react";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { InputField } from "@/shared/ui/auth/InputField";
import { SelectField } from "@/shared/ui/auth/SelectField";
import { MultiSelect } from "./ui/MultiSelect";
import { getUsers } from "@/entities/users/api";
import { getMachines } from "@/entities/machines";
import { patchShift } from "@/entities/shifts/api";

export default function EditShiftModal({ isOpen, onClose, onSuccess, shift }) {
    const [users, setUsers] = useState([]);
    const [machines, setMachines] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        start_time: "",
        end_time: "",
        shift_type: "",
        production_plan: "",
        factual_quantity: "",
        type: "",
        supervisor_id: "",
        executor_ids: [],
        machine_ids: [],
    });

    const toDateInput = iso => {
        if (!iso) return "";
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return "";
        return d.toISOString().slice(0, 10);
    };

    useEffect(() => {
        if (!isOpen || !shift) return;
        setFormData({
            name: shift.name ?? "",
            description: shift.description ?? "",
            start_time: toDateInput(shift.start_time),
            end_time: toDateInput(shift.end_time),
            shift_type: shift.shift_type ?? "",
            production_plan: shift.production_plan ?? "",
            factual_quantity: String(shift.factual_quantity ?? ""),
            type: shift.type ?? "",
            supervisor_id: shift?.supervisor?.id ?? shift?.supervisor_id ?? "",
            executor_ids: shift?.executors?.map(e => e.id) ?? shift?.executor_ids ?? [],
            machine_ids: shift?.machines?.map(m => m.id) ?? shift?.machine_ids ?? [],
        });
        setError("");
    }, [isOpen, shift]);

    useEffect(() => {
        if (!isOpen) return;
        (async () => {
            try {
                const [usersData, machinesData] = await Promise.all([getUsers(), getMachines()]);
                setUsers(usersData || []);
                setMachines(machinesData || []);
            } catch (err) {
                console.error(err);
                setError("Не удалось загрузить справочники пользователей/оборудования");
            }
        })();
    }, [isOpen]);

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleExecutorsChange = ids => setFormData(p => ({ ...p, executor_ids: ids }));
    const handleMachinesChange = ids => setFormData(p => ({ ...p, machine_ids: ids }));

    const supervisorOptions = useMemo(
        () =>
            users.map(u => ({
                value: u.id,
                label: `${u.first_name} ${u.last_name}`.trim() || u.email,
            })),
        [users]
    );
    const executorOptions = supervisorOptions;

    const machineOptions = useMemo(
        () =>
            machines.map(m => ({
                value: m.id,
                label: `${m.name} (${m.model})`,
            })),
        [machines]
    );

    const shiftTypeOptions = [
        { value: "Утренняя", label: "Утренняя" },
        { value: "Дневная", label: "Дневная" },
        { value: "Вечерняя", label: "Вечерняя" },
        { value: "Ночная", label: "Ночная" },
    ];

    const productionTypeOptions = [
        { value: "Добывающая", label: "Добывающая" },
        { value: "Перерабатывающая", label: "Перерабатывающая" },
        { value: "Сборочная", label: "Сборочная" },
    ];

    const buildPatchPayload = () => {
        const toISO = v => (v ? new Date(v).toISOString() : "");
        const payload = {
            name: formData.name || undefined,
            description: formData.description || undefined,
            start_time: formData.start_time ? toISO(formData.start_time) : undefined,
            end_time: formData.end_time ? toISO(formData.end_time) : undefined,
            shift_type: formData.shift_type || undefined,
            production_plan: formData.production_plan || undefined,
            factual_quantity:
                formData.factual_quantity !== "" ? Number(formData.factual_quantity) : undefined,
            type: formData.type || undefined,
            supervisor_id: formData.supervisor_id || undefined,
            executor_ids: formData.executor_ids?.length ? formData.executor_ids : undefined,
            machine_ids: formData.machine_ids?.length ? formData.machine_ids : undefined,
        };
        Object.keys(payload).forEach(k => payload[k] === undefined && delete payload[k]);
        return payload;
    };

    const onSubmit = async e => {
        e.preventDefault();
        if (!shift?.id) return;
        setIsLoading(true);
        setError("");
        try {
            await patchShift(shift.id, buildPatchPayload());
            onSuccess && onSuccess();
            onClose && onClose();
        } catch (err) {
            console.error("Ошибка обновления смены:", err);
            setError(err?.message || "Ошибка при обновлении смены");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen || !shift) return null;

    return (
        <div className='fixed inset-0 z-80 bg-black/50 transition-opacity ease-in-out flex items-center justify-center p-4'>
            <div className='bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
                <h2 className='text-2xl font-bold text-slate-900 mb-6'>Редактировать смену</h2>

                {error && (
                    <div className='mb-4 p-3 rounded-lg bg-red-50 border border-red-200'>
                        <p className='text-sm text-red-600'>{error}</p>
                    </div>
                )}

                <form
                    onSubmit={onSubmit}
                    className='space-y-6'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <InputField
                            label='Название смены'
                            value={formData.name}
                            onChange={handleChange}
                            name='name'
                            placeholder='Введите название смены'
                        />

                        <SelectField
                            label='Тип смены'
                            value={formData.shift_type}
                            onChange={handleChange}
                            name='shift_type'
                            options={shiftTypeOptions}
                        />

                        <InputField
                            label='Дата начала'
                            type='date'
                            value={formData.start_time}
                            onChange={handleChange}
                            name='start_time'
                        />

                        <InputField
                            label='Дата окончания'
                            type='date'
                            value={formData.end_time}
                            onChange={handleChange}
                            name='end_time'
                        />

                        <InputField
                            label='План производства'
                            value={formData.production_plan}
                            onChange={handleChange}
                            name='production_plan'
                            placeholder='Описание плана'
                        />

                        <InputField
                            label='Фактическое количество'
                            type='number'
                            value={formData.factual_quantity}
                            onChange={handleChange}
                            name='factual_quantity'
                            placeholder='0'
                        />

                        <SelectField
                            label='Тип производства'
                            value={formData.type}
                            onChange={handleChange}
                            name='type'
                            options={productionTypeOptions}
                        />

                        <SelectField
                            label='Руководитель смены'
                            value={formData.supervisor_id}
                            onChange={handleChange}
                            name='supervisor_id'
                            options={supervisorOptions}
                        />
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-slate-700 mb-2'>
                            Исполнители
                        </label>
                        <MultiSelect
                            options={executorOptions}
                            selectedValues={formData.executor_ids}
                            onChange={handleExecutorsChange}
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
                            onChange={handleMachinesChange}
                            placeholder='Выберите оборудование...'
                        />
                    </div>

                    <InputField
                        label='Описание'
                        value={formData.description}
                        onChange={handleChange}
                        name='description'
                        multiline
                        rows={3}
                        placeholder='Подробное описание смены...'
                    />

                    <div className='flex gap-3 justify-end pt-4 border-t border-slate-200'>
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
                            className='!w-auto min-w-[140px]'>
                            {isLoading ? "Сохранение..." : "Сохранить изменения"}
                        </MyButton>
                    </div>
                </form>
            </div>
        </div>
    );
}
