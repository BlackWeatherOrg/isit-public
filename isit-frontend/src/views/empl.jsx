"use client";
import { InputField } from "@/shared/ui/auth/InputField";
import { MyButton } from "@/shared/ui/auth/MyButton";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import GroupWorkOutlinedIcon from "@mui/icons-material/GroupWorkOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import { ShiftsTable } from "@/shared/ui/empl/shiftTable";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { useEmpl } from "@/features/empl/model/useEmpl";
import { useRouter } from "next/navigation";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import { CreateShiftModal } from "@/features/empl/ui/CreateShiftModal";
import { useCreateShift } from "@/features/empl/model/useCreateShift";
import { SelectField } from "@/shared/ui/auth/SelectField";
import { getCurrentUser } from "@/entities/users/api";
import { useEffect } from "react";
export default function EmplPage() {
    const router = useRouter();
    const {
        employeeId,
        isAdmin,
        employee,
        isEditing,
        formData,
        isLoading,
        isSaving,
        error,
        saveError,
        saveSuccess,
        createShiftSuccess,
        handleEditToggle,
        handleSave,
        handleRoleChange,
        handleInputChange,
        handleShiftEdit,
        handleCreateShiftSuccess,
        shifts,
        getDepartmentOptions,
        getPositionOptions,
    } = useEmpl();

    const {
        isOpen: isCreateShiftModalOpen,
        isLoading: isCreateShiftLoading,
        isLoadingMachines,
        error: createShiftError,
        formData: createShiftFormData,
        machines,
        shiftTypeOptions,
        openModal: openCreateShiftModal,
        closeModal: closeCreateShiftModal,
        handleInputChange: handleCreateShiftInputChange,
        handleMachineSelection,
        handleSubmit: handleCreateShiftSubmit,
    } = useCreateShift(employeeId, handleCreateShiftSuccess);

    const departmentOptions = getDepartmentOptions();
    const positionOptions = getPositionOptions();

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

    if (error) {
        return (
            <ProtectedRoute>
                <div className='min-h-[calc(100vh-64px)] bg-slate-50/30 flex items-center justify-center'>
                    <div className='text-center'>
                        <h2 className='text-xl font-bold text-red-600 mb-2'>Ошибка загрузки</h2>
                        <p className='text-slate-600'>{error}</p>
                    </div>
                </div>
            </ProtectedRoute>
        );
    }

    if (!employee) {
        return (
            <ProtectedRoute>
                <div className='min-h-[calc(100vh-64px)] bg-slate-50/30 flex items-center justify-center'>
                    <div className='text-center'>
                        <h2 className='text-xl font-bold text-slate-600'>Сотрудник не найден</h2>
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

                    <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                        <div>
                            <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
                                Карточка сотрудника
                            </h1>
                            <p className='mt-1 text-sm text-slate-600'>
                                ID: {employeeId} • {employee.role || "Сотрудник"}
                            </p>
                        </div>

                        {isAdmin && (
                            <div className='flex gap-3'>
                                {isEditing ? (
                                    <>
                                        <MyButton
                                            size='md'
                                            onClick={handleSave}
                                            disabled={isSaving}
                                            className='!w-auto'>
                                            <SaveOutlinedIcon fontSize='small' />
                                            {isSaving ? "Сохранение..." : "Сохранить"}
                                        </MyButton>
                                        <MyButton
                                            size='md'
                                            variant='ghost'
                                            onClick={handleEditToggle}
                                            disabled={isSaving}
                                            className='!w-auto'>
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

                    {saveError && (
                        <div className='mb-4 p-4 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>Ошибка сохранения: {saveError}</p>
                        </div>
                    )}

                    {saveSuccess && (
                        <div className='mb-4 p-4 rounded-xl bg-green-50 border border-green-200'>
                            <p className='text-sm text-green-600'>
                                Данные сотрудника успешно обновлены
                            </p>
                        </div>
                    )}

                    <div className='grid grid-cols-1 gap-6 lg:grid-cols-2 mb-8'>
                        <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                            <h2 className='text-lg font-semibold text-slate-900 mb-4'>
                                Основная информация
                            </h2>
                            <div className='space-y-4'>
                                <div className='space-y-4'>
                                    <InputField
                                        size='lg'
                                        label='Фамилия'
                                        name='last_name'
                                        value={formData.last_name || ""}
                                        onChange={e =>
                                            handleInputChange("last_name", e.target.value)
                                        }
                                        icon={PersonOutlineIcon}
                                        disabled={!isEditing}
                                    />
                                    <InputField
                                        size='lg'
                                        label='Имя'
                                        name='first_name'
                                        value={formData.first_name || ""}
                                        onChange={e =>
                                            handleInputChange("first_name", e.target.value)
                                        }
                                        icon={PersonOutlineIcon}
                                        disabled={!isEditing}
                                    />
                                    <InputField
                                        size='lg'
                                        label='Отчество'
                                        name='middle_name'
                                        value={formData.middle_name || ""}
                                        onChange={e =>
                                            handleInputChange("middle_name", e.target.value)
                                        }
                                        icon={PersonOutlineIcon}
                                        disabled={!isEditing}
                                    />
                                </div>
                                <InputField
                                    size='lg'
                                    label='Email'
                                    name='email'
                                    type='email'
                                    value={formData.email || ""}
                                    onChange={e => handleInputChange("email", e.target.value)}
                                    icon={EmailOutlinedIcon}
                                    disabled={true}
                                />
                                <InputField
                                    size='lg'
                                    label='Телефон'
                                    name='telephone'
                                    type='tel'
                                    value={formData.telephone || ""}
                                    onChange={e => handleInputChange("telephone", e.target.value)}
                                    icon={PhoneIphoneOutlinedIcon}
                                    disabled={!isEditing}
                                />
                            </div>
                        </div>

                        <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                            <h2 className='text-lg font-semibold text-slate-900 mb-4'>
                                Организационная информация
                            </h2>
                            <div className='space-y-4'>
                                <SelectField
                                    size='lg'
                                    label='Отдел'
                                    name='department'
                                    value={formData.department || ""}
                                    onChange={e => handleInputChange("department", e.target.value)}
                                    icon={BusinessCenterOutlinedIcon}
                                    options={departmentOptions}
                                    disabled={!isEditing}
                                />

                                <SelectField
                                    size='lg'
                                    label='Должность'
                                    name='position'
                                    value={formData.position || ""}
                                    onChange={e => handleInputChange("position", e.target.value)}
                                    icon={BusinessCenterOutlinedIcon}
                                    options={positionOptions}
                                    disabled={!isEditing}
                                />
                                <InputField
                                    size='lg'
                                    label='Дата найма'
                                    name='hiring_date'
                                    type='date'
                                    value={formData.hiring_date || ""}
                                    onChange={e => handleInputChange("hiring_date", e.target.value)}
                                    icon={CalendarTodayOutlinedIcon}
                                    disabled={!isEditing}
                                />
                                {isAdmin ? (
                                    <SelectField
                                        size='lg'
                                        label='Роль'
                                        name='role'
                                        value={formData.role || ""}
                                        onChange={e => handleRoleChange(e.target.value)}
                                        icon={GroupWorkOutlinedIcon}
                                        options={[
                                            { value: "Employee", label: "Сотрудник" },
                                            { value: "Boss", label: "Начальник" },
                                        ]}
                                        disabled={false} 
                                    />
                                ) : (
                                    <InputField
                                        size='lg'
                                        label='Роль'
                                        name='role'
                                        value={formData.role || ""}
                                        onChange={e => handleInputChange("role", e.target.value)}
                                        icon={GroupWorkOutlinedIcon}
                                        disabled={true}
                                    />
                                )}
                            </div>
                        </div>
                    </div>

                    <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4'>
                            <div>
                                <h2 className='text-lg font-semibold text-slate-900'>
                                    История смен
                                </h2>
                                <p className='text-sm text-slate-600 mt-1'>
                                    {isAdmin
                                        ? "Вы можете редактировать данные смен"
                                        : "Просмотр данных смен"}
                                </p>
                            </div>

                            {isAdmin && (
                                <MyButton
                                    size='md'
                                    onClick={openCreateShiftModal}
                                    className='!w-auto mt-3 sm:mt-0'>
                                    <AddOutlinedIcon fontSize='small' />
                                    Создать смену
                                </MyButton>
                            )}
                        </div>

                        <ShiftsTable
                            data={shifts}
                            isAdmin={isAdmin}
                            onEdit={handleShiftEdit}
                        />
                    </div>
                </div>
                <CreateShiftModal
                    isOpen={isCreateShiftModalOpen}
                    onClose={closeCreateShiftModal}
                    onSubmit={handleCreateShiftSubmit}
                    isLoading={isCreateShiftLoading}
                    isLoadingMachines={isLoadingMachines}
                    error={createShiftError}
                    formData={createShiftFormData}
                    machines={machines}
                    shiftTypeOptions={shiftTypeOptions}
                    onInputChange={handleCreateShiftInputChange}
                    onMachineSelection={handleMachineSelection}
                />
            </div>
        </ProtectedRoute>
    );
}
