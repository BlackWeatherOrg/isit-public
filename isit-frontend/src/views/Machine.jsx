"use client";
import { InputField } from "@/shared/ui/auth/InputField";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { SelectField } from "@/shared/ui/auth/SelectField";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import { MachineUsageTable } from "@/shared/ui/machines/MachineUsageTable";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { useMachine } from "@/features/machine/useMachine";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "@/entities/users/api";
import { useEffect } from "react";

export default function MachinePage() {
    const router = useRouter();
    const {
        machine,
        formData,
        isEditing,
        isLoading,
        error,
        isSaving,
        saveError,
        saveSuccess,
        departments,
        isLoadingDepartments,
        isAdmin,
        statusOptions,
        handleEditToggle,
        handleSave,
        handleInputChange,
        handleUsageEdit,
        formatDate,
        refetchMachine,
    } = useMachine();

    const fetchUser = async () => {
        try {
            await getCurrentUser();
        } catch (err) {
            console.error("Error fetching user:", err);
        }
    };
    useEffect(() => {
        fetchUser();
    }, []);

    if (isLoading) {
        return (
            <ProtectedRoute>
                <div className='min-h-[calc(100vh-64px)] bg-slate-50/30 flex items-center justify-center'>
                    <div className='animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900'></div>
                </div>
            </ProtectedRoute>
        );
    }

    if (error && !machine) {
        return (
            <ProtectedRoute>
                <div className='min-h-[calc(100vh-64px)] bg-slate-50/30'>
                    <div className='mx-auto max-w-7xl p-6'>
                        <div className='mb-4'>
                            <MyButton
                                size='sm'
                                variant='ghost'
                                onClick={() => router.back()}
                                className='!w-auto gap-2 text-slate-600 hover:text-slate-900'>
                                <ArrowBackOutlinedIcon fontSize='small' />
                                Назад
                            </MyButton>
                        </div>
                        <div className='text-center'>
                            <h1 className='text-2xl font-bold text-slate-900 mb-4'>
                                Ошибка загрузки
                            </h1>
                            <p className='text-red-600 mb-4'>{error}</p>
                            <button
                                onClick={refetchMachine}
                                className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'>
                                Попробовать снова
                            </button>
                        </div>
                    </div>
                </div>
            </ProtectedRoute>
        );
    }

    if (!machine) {
        return (
            <ProtectedRoute>
                <div className='min-h-[calc(100vh-64px)] bg-slate-50/30'>
                    <div className='mx-auto max-w-7xl p-6'>
                        <div className='mb-4'>
                            <MyButton
                                size='sm'
                                variant='ghost'
                                onClick={() => router.back()}
                                className='!w-auto gap-2 text-slate-600 hover:text-slate-900'>
                                <ArrowBackOutlinedIcon fontSize='small' />
                                Назад
                            </MyButton>
                        </div>
                        <div className='text-center'>
                            <h1 className='text-2xl font-bold text-slate-900'>Станок не найден</h1>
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
                    <div className='mb-4'>
                        <MyButton
                            size='sm'
                            variant='ghost'
                            onClick={() => router.back()}
                            className='!w-auto gap-2 text-slate-600 hover:text-slate-900'>
                            <ArrowBackOutlinedIcon fontSize='small' />
                            Назад
                        </MyButton>
                    </div>

                    {error && (
                        <div className='mb-6 p-4 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>Ошибка загрузки: {error}</p>
                        </div>
                    )}

                    {saveError && (
                        <div className='mb-6 p-4 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>Ошибка сохранения: {saveError}</p>
                        </div>
                    )}

                    {saveSuccess && (
                        <div className='mb-6 p-4 rounded-xl bg-green-50 border border-green-200'>
                            <p className='text-sm text-green-600'>
                                Данные станка успешно обновлены
                            </p>
                        </div>
                    )}

                    <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                        <div>
                            <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
                                Карточка оборудования
                            </h1>
                            <p className='mt-1 text-sm text-slate-600'>
                                ID: {machine.id} • Статус: {machine.status}
                            </p>
                            <p className='mt-1 text-sm text-slate-600'>
                                Создан: {formatDate(machine.created_at)} • Обновлен:{" "}
                                {formatDate(machine.updated_at)}
                            </p>
                        </div>

                        {isAdmin && (
                            <div className='flex gap-3'>
                                {isEditing ? (
                                    <>
                                        <MyButton
                                            size='md'
                                            onClick={handleSave}
                                            className='!w-auto'
                                            disabled={isSaving}>
                                            <SaveOutlinedIcon fontSize='small' />
                                            {isSaving ? "Сохранение..." : "Сохранить"}
                                        </MyButton>
                                        <MyButton
                                            size='md'
                                            variant='ghost'
                                            onClick={handleEditToggle}
                                            className='!w-auto'
                                            disabled={isSaving}>
                                            <CancelOutlinedIcon fontSize='small' />
                                            Отмена
                                        </MyButton>
                                    </>
                                ) : (
                                    <MyButton
                                        size='md'
                                        onClick={handleEditToggle}
                                        className='!w-auto'>
                                        <EditOutlinedIcon fontSize='small' />
                                        Редактировать
                                    </MyButton>
                                )}
                            </div>
                        )}
                    </div>

                    <div className='grid grid-cols-1 gap-6 lg:grid-cols-2 mb-8'>
                        <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                            <h2 className='text-lg font-semibold text-slate-900 mb-4'>
                                Основная информация
                            </h2>
                            <div className='space-y-4'>
                                <InputField
                                    size='lg'
                                    label='Название станка'
                                    name='name'
                                    value={formData.name || ""}
                                    onChange={e => handleInputChange("name", e.target.value)}
                                    icon={BuildOutlinedIcon}
                                    disabled={!isEditing || !isAdmin}
                                />
                                <InputField
                                    size='lg'
                                    label='Модель'
                                    name='model'
                                    value={formData.model || ""}
                                    onChange={e => handleInputChange("model", e.target.value)}
                                    icon={BuildOutlinedIcon}
                                    disabled={!isEditing || !isAdmin}
                                />
                                <InputField
                                    size='lg'
                                    label='Серийный номер'
                                    name='serial_number'
                                    value={formData.serial_number || ""}
                                    onChange={e =>
                                        handleInputChange("serial_number", e.target.value)
                                    }
                                    icon={BuildOutlinedIcon}
                                    disabled={!isEditing || !isAdmin}
                                />
                            </div>
                        </div>

                        <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                            <h2 className='text-lg font-semibold text-slate-900 mb-4'>
                                Эксплуатационная информация
                            </h2>
                            <div className='space-y-4'>
                                <SelectField
                                    size='lg'
                                    label='Статус'
                                    name='status'
                                    value={formData.status || ""}
                                    onChange={e => handleInputChange("status", e.target.value)}
                                    options={statusOptions}
                                    icon={SpeedOutlinedIcon}
                                    disabled={!isEditing || !isAdmin}
                                />
                                {isLoadingDepartments && (
                                    <div className='text-sm text-slate-500'>
                                        Загрузка отделов...
                                    </div>
                                )}
                                <InputField
                                    size='lg'
                                    label='Последнее использование'
                                    name='last_used_at'
                                    type='datetime-local'
                                    value={
                                        formData.last_used_at
                                            ? formData.last_used_at.slice(0, 16)
                                            : ""
                                    }
                                    onChange={e =>
                                        handleInputChange("last_used_at", e.target.value)
                                    }
                                    icon={CalendarTodayOutlinedIcon}
                                    disabled={true}
                                />
                            </div>
                        </div>
                    </div>

                    <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4'>
                            <h2 className='text-lg font-semibold text-slate-900'>
                                История использования
                            </h2>
                        </div>

                        <MachineUsageTable
                            data={machine.history || []}
                            isAdmin={isAdmin}
                        />
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
