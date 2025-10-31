import { useState } from "react";
import { InputField } from "@/shared/ui/auth/InputField";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { SelectField } from "@/shared/ui/auth/SelectField";
import AddIcon from "@mui/icons-material/Add";
import ScheduleIcon from "@mui/icons-material/Schedule";
import AssignmentIcon from "@mui/icons-material/Assignment";
import TargetIcon from "@mui/icons-material/Flag";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import SearchIcon from "@mui/icons-material/Search";
export function CreateShiftModal({
    isOpen,
    onClose,
    onSubmit,
    isLoading,
    isLoadingMachines,
    error,
    formData,
    machines,
    shiftTypeOptions,
    onInputChange,
    onMachineSelection,
}) {
    const [searchMachine, setSearchMachine] = useState("");

    const filteredMachines = machines.filter(
        machine =>
            machine.name?.toLowerCase().includes(searchMachine.toLowerCase()) ||
            machine.model?.toLowerCase().includes(searchMachine.toLowerCase()) ||
            machine.serial_number?.toLowerCase().includes(searchMachine.toLowerCase())
    );

    const handleClose = () => {
        onClose();
    };

    const handleDateTimeChange = (field, value) => {
        onInputChange(field, value);
    };

    if (!isOpen) return null;

    return (
        <div className='fixed inset-0 z-50 bg-black/50 transition-opacity ease-in-out flex items-center justify-center p-4'>
            <div className='bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
                <div className='p-6'>
                    <h2 className='text-xl font-bold text-slate-900 mb-4'>Создать новую смену</h2>

                    {error && (
                        <div className='mb-4 p-3 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>{error}</p>
                        </div>
                    )}

                    <form
                        onSubmit={onSubmit}
                        className='space-y-4'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <InputField
                                size='lg'
                                label='Название смены'
                                name='name'
                                value={formData.name}
                                onChange={e => onInputChange("name", e.target.value)}
                                placeholder='Введите название смены'
                                icon={AssignmentIcon}
                                required
                            />

                            <SelectField
                                size='lg'
                                label='Тип смены'
                                name='shift_type'
                                value={formData.shift_type}
                                onChange={e => onInputChange("shift_type", e.target.value)}
                                options={shiftTypeOptions}
                                icon={ScheduleIcon}
                                required
                            />
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <InputField
                                size='lg'
                                label='Дата и время начала'
                                name='start_time'
                                type='date'
                                value={formData.start_time}
                                onChange={e => handleDateTimeChange("start_time", e.target.value)}
                                icon={ScheduleIcon}
                                required
                            />

                            <InputField
                                size='lg'
                                label='Дата и время окончания'
                                name='end_time'
                                type='date'
                                value={formData.end_time}
                                onChange={e => handleDateTimeChange("end_time", e.target.value)}
                                icon={ScheduleIcon}
                                required
                            />
                        </div>

                        <InputField
                            size='lg'
                            label='План производства'
                            name='production_plan'
                            value={formData.production_plan}
                            onChange={e => onInputChange("production_plan", e.target.value)}
                            placeholder='Введите план производства'
                            icon={BusinessCenterIcon}
                        />

                        <InputField
                            size='lg'
                            label='Целевое количество'
                            name='target_quantity'
                            type='number'
                            value={formData.target_quantity}
                            onChange={e => onInputChange("target_quantity", e.target.value)}
                            placeholder='Введите целевое количество'
                            icon={TargetIcon}
                        />

                        <InputField
                            multiline
                            rows={3}
                            size='lg'
                            label='Описание смены'
                            name='description'
                            value={formData.description}
                            onChange={e => onInputChange("description", e.target.value)}
                            placeholder='Введите описание смены'
                        />

                        <div className='space-y-2'>
                            <label className='block text-xs font-medium tracking-wide text-slate-600'>
                                Выберите машины
                            </label>
                            <InputField
                                size='sm'
                                label='Поиск машин'
                                name='machine_search'
                                value={searchMachine}
                                onChange={e => setSearchMachine(e.target.value)}
                                placeholder='Поиск по названию, модели или серийному номеру...'
                                icon={SearchIcon}
                            />

                            {isLoadingMachines ? (
                                <div className='text-sm text-slate-500'>
                                    Загрузка списка машин...
                                </div>
                            ) : (
                                <div className='max-h-48 overflow-y-auto border border-slate-200 rounded-2xl p-3 space-y-2'>
                                    {filteredMachines.length === 0 ? (
                                        <div className='text-sm text-slate-500 text-center py-2'>
                                            {searchMachine
                                                ? "Машины не найдены"
                                                : "Нет доступных машин"}
                                        </div>
                                    ) : (
                                        filteredMachines.map(machine => (
                                            <label
                                                key={machine.id}
                                                className='flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer'>
                                                <input
                                                    type='checkbox'
                                                    checked={
                                                        formData.machine_ids?.includes(
                                                            machine.id
                                                        ) || false
                                                    }
                                                    onChange={() => onMachineSelection(machine.id)}
                                                    className='rounded border-slate-300 text-slate-900 focus:ring-slate-300'
                                                />
                                                <div className='flex-1'>
                                                    <div className='text-sm font-medium text-slate-900'>
                                                        {machine.name}
                                                    </div>
                                                    <div className='text-xs text-slate-500'>
                                                        {machine.model} • {machine.serial_number}
                                                    </div>
                                                    <div className='text-xs'>
                                                        <span
                                                            className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium ${
                                                                machine.status === "Доступна"
                                                                    ? "bg-green-100 text-green-800"
                                                                    : machine.status === "Сломана"
                                                                    ? "bg-red-100 text-red-800"
                                                                    : "bg-gray-100 text-gray-800"
                                                            }`}>
                                                            {machine.status}
                                                        </span>
                                                    </div>
                                                </div>
                                            </label>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>

                        <div className='flex gap-3 pt-4'>
                            <MyButton
                                type='submit'
                                size='md'
                                disabled={isLoading || isLoadingMachines}
                                className='flex-1'>
                                <AddIcon fontSize='small' />
                                {isLoading ? "Создание..." : "Создать смену"}
                            </MyButton>
                            <MyButton
                                type='button'
                                size='md'
                                variant='ghost'
                                onClick={handleClose}
                                disabled={isLoading}
                                className='flex-1'>
                                Отмена
                            </MyButton>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
