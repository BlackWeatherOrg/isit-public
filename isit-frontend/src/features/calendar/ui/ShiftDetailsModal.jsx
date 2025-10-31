"use client";
import {
    Close,
    GroupsOutlined,
    ScheduleOutlined,
    PersonOutlineOutlined,
    BuildOutlined,
    CheckCircleOutlined,
    ErrorOutlineOutlined,
    ScheduleOutlined as ScheduleIcon,
} from "@mui/icons-material";

const ShiftDetailsModal = ({ isOpen, onClose, shift }) => {
    if (!isOpen || !shift) return null;
    const getShiftStatus = shift => {
        const now = new Date();
        const startTime = new Date(shift.start_time);
        const endTime = new Date(shift.end_time);

        if (now < startTime) {
            return { color: "text-blue-600", icon: ScheduleIcon, status: "Запланирована" };
        } else if (now >= startTime && now <= endTime) {
            return {
                color: "text-orange-600",
                icon: ErrorOutlineOutlined,
                status: "В процессе",
            };
        } else {
            return { color: "text-green-600", icon: CheckCircleOutlined, status: "Завершена" };
        }
    };

    const formatTime = dateString => {
        if (!dateString) return "";
        try {
            const date = new Date(dateString);
            return date.toLocaleTimeString("ru-RU", {
                hour: "2-digit",
                minute: "2-digit",
            });
        } catch (error) {
            return "";
        }
    };

    const formatDate = dateString => {
        if (!dateString) return "";
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
            });
        } catch (error) {
            return "";
        }
    };

    const status = getShiftStatus(shift);
    const StatusIcon = status.icon;

    return (
        <div className='fixed inset-0 z-80 bg-black/50 transition-opacity ease-in-out flex items-center justify-center p-4'>
            <div className='bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
                <div className='flex justify-between items-start mb-6'>
                    <div>
                        <h2 className='text-2xl font-bold text-slate-900'>
                            {shift.name || "Смена"}
                        </h2>
                        <p className='text-sm text-slate-600 mt-1'>
                            Создана: {formatDate(shift.created_at)}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className='text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100 cursor-pointer'>
                        <Close className='w-6 h-6' />
                    </button>
                </div>

                <div className='space-y-6'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className='bg-slate-50 rounded-xl p-5 border border-slate-200'>
                            <h3 className='font-semibold text-slate-900 mb-4 text-lg flex items-center gap-2'>
                                <StatusIcon className={status.color} />
                                Статус смены
                            </h3>
                            <div className='text-center py-2'>
                                <div
                                    className={`inline-flex px-4 py-2 rounded-full text-base font-semibold ${
                                        status.status === "Запланирована"
                                            ? "bg-blue-100 text-blue-800 border border-blue-300"
                                            : status.status === "В процессе"
                                            ? "bg-orange-100 text-orange-800 border border-orange-300"
                                            : "bg-green-100 text-green-800 border border-green-300"
                                    }`}>
                                    {status.status}
                                </div>
                            </div>
                        </div>

                        <div className='bg-slate-50 rounded-xl p-5 border border-slate-200'>
                            <h3 className='font-semibold text-slate-900 mb-4 text-lg flex items-center gap-2'>
                                <ScheduleOutlined className='text-slate-400' />
                                Время работы
                            </h3>
                            <div className='space-y-2'>
                                <div>
                                    <div className='text-sm text-slate-600'>Начало</div>
                                    <div className='font-semibold text-slate-900'>
                                        {formatDate(shift.start_time)} в{" "}
                                        {formatTime(shift.start_time)}
                                    </div>
                                </div>
                                <div>
                                    <div className='text-sm text-slate-600'>Окончание</div>
                                    <div className='font-semibold text-slate-900'>
                                        {formatDate(shift.end_time)} в {formatTime(shift.end_time)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className='bg-slate-50 rounded-xl p-5 border border-slate-200'>
                            <h3 className='font-semibold text-slate-900 mb-4 text-lg flex items-center gap-2'>
                                <PersonOutlineOutlined className='text-slate-400' />
                                Персонал
                            </h3>
                            <div className='space-y-3'>
                                <div>
                                    <div className='text-sm text-slate-600'>Руководитель</div>
                                    <div className='font-semibold text-slate-900'>
                                        {`${shift.supervisor?.first_name} ${shift.supervisor?.first_name}`}
                                    </div>
                                </div>
                                <div>
                                    <div className='text-sm text-slate-600'>Исполнители</div>
                                    <div className='space-y-1 mt-1'>
                                        {shift.executors?.map((executor, index) => (
                                            <div
                                                key={executor.id}
                                                className='text-slate-900'>
                                                {`${executor.first_name} ${executor.first_name}`}
                                            </div>
                                        ))}
                                        {(!shift.executors || shift.executors.length === 0) && (
                                            <div className='text-slate-500'>Не указаны</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='bg-slate-50 rounded-xl p-5 border border-slate-200'>
                            <h3 className='font-semibold text-slate-900 mb-4 text-lg flex items-center gap-2'>
                                <BuildOutlined className='text-slate-400' />
                                Оборудование
                            </h3>
                            <div className='space-y-2'>
                                {shift.machines?.map((machine, index) => (
                                    <div
                                        key={machine.id}
                                        className='text-slate-900'>
                                        <div className='font-medium'>{machine.name}</div>
                                        <div className='text-sm text-slate-600'>
                                            {machine.model}
                                        </div>
                                    </div>
                                ))}
                                {(!shift.machines || shift.machines.length === 0) && (
                                    <div className='text-slate-500'>Оборудование не указано</div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className='bg-slate-50 rounded-xl p-5 border border-slate-200'>
                        <h3 className='font-semibold text-slate-900 mb-4 text-lg flex items-center gap-2'>
                            <GroupsOutlined className='text-slate-400' />
                            Дополнительная информация
                        </h3>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <div>
                                <div className='text-sm text-slate-600'>Тип смены</div>
                                <div className='font-semibold text-slate-900'>
                                    {shift.shift_type || "Не указан"}
                                </div>
                            </div>
                            <div>
                                <div className='text-sm text-slate-600'>План производства</div>
                                <div className='font-semibold text-slate-900'>
                                    {shift.production_plan || "Не указан"}
                                </div>
                            </div>
                            <div>
                                <div className='text-sm text-slate-600'>Целевое количество</div>
                                <div className='font-semibold text-slate-900'>
                                    {shift.target_quantity || 0}
                                </div>
                            </div>
                        </div>
                    </div>

                    {shift.description && (
                        <div className='bg-slate-50 rounded-xl p-5 border border-slate-200'>
                            <h3 className='font-semibold text-slate-900 mb-4 text-lg'>Описание</h3>
                            <p className='text-slate-700 leading-relaxed'>{shift.description}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ShiftDetailsModal;
