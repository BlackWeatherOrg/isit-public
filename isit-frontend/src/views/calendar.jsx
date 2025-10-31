"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MyButton } from "@/shared/ui/auth/MyButton";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import TodayOutlinedIcon from "@mui/icons-material/TodayOutlined";
import NavigateBeforeOutlinedIcon from "@mui/icons-material/NavigateBeforeOutlined";
import NavigateNextOutlinedIcon from "@mui/icons-material/NavigateNextOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { getShifts } from "@/entities/shifts/api";
import CreateShiftModal from "@/features/calendar/ui/CreateShiftModal";
import AddIcon from "@mui/icons-material/Add";
import ShiftDetailsModal from "@/features/calendar/ui/ShiftDetailsModal";
import { getCurrentUser } from "@/entities/users/api";
import { useSelector } from "react-redux";
import EditShiftModal from "@/features/calendar/EditShiftModal";
export default function ProductionCalendar() {
    const router = useRouter();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [daysToShow, setDaysToShow] = useState(14);
    const [shifts, setShifts] = useState([]);
    const [selectedShift, setSelectedShift] = useState(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const isAdmin = useSelector(state => state.auth.isAdmin);
    useEffect(() => {
        fetchShifts();
    }, [currentDate]);

    const handleOpenShiftDetails = shift => {
        setSelectedShift(shift);
        if (isAdmin) {
            setIsEditModalOpen(true); 
        } else {
            setIsDetailsModalOpen(true); 
        }
    };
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

    const fetchShifts = async () => {
        setIsLoading(true);
        setError("");
        try {
            const shiftsData = await getShifts();
            setShifts(shiftsData || []);
        } catch (err) {
            console.error("Ошибка загрузки смен:", err);
            setError(err.message || "Ошибка при загрузке данных смен");
        } finally {
            setIsLoading(false);
        }
    };

    const generateDateRange = () => {
        const dates = [];
        const startDate = new Date(currentDate);

        for (let i = 0; i < daysToShow; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            dates.push(date);
        }
        return dates;
    };

    const goToPreviousPeriod = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() - daysToShow);
        setCurrentDate(newDate);
    };

    const goToNextPeriod = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() + daysToShow);
        setCurrentDate(newDate);
    };

    const goToToday = () => {
        setCurrentDate(new Date());
    };

    const formatDate = date => {
        return date.toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const formatDayHeader = date => {
        return date.toLocaleDateString("ru-RU", {
            weekday: "long",
            day: "numeric",
        });
    };

    const isToday = date => {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    };

    const isWeekend = date => {
        const day = date.getDay();
        return day === 0 || day === 6;
    };

    const getShiftsForDate = date => {
        if (!shifts || !Array.isArray(shifts)) return [];

        return shifts.filter(shift => {
            if (!shift.start_time) return false;

            const shiftDate = new Date(shift.start_time);
            return shiftDate.toDateString() === date.toDateString();
        });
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

    const getShiftStatus = shift => {
        const now = new Date();
        const startTime = new Date(shift.start_time);
        const endTime = new Date(shift.end_time);

        if (now < startTime) {
            return { color: "text-blue-600", icon: ScheduleOutlinedIcon, status: "Запланирована" };
        } else if (now >= startTime && now <= endTime) {
            return {
                color: "text-orange-600",
                icon: ErrorOutlineOutlinedIcon,
                status: "В процессе",
            };
        } else {
            return { color: "text-green-600", icon: CheckCircleOutlinedIcon, status: "Завершена" };
        }
    };

    const dates = generateDateRange();

    return (
        <ProtectedRoute>
            <div className='min-h-[calc(100vh-64px)] bg-slate-50/30'>
                <div className='mx-auto max-w-[95vw] p-4'>
                    <div className='mb-6'>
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

                        <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6'>
                            <div>
                                <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
                                    Производственный календарь
                                </h1>
                                <p className='mt-1 text-sm text-slate-600'>
                                    {formatDate(dates[0])} - {formatDate(dates[dates.length - 1])}
                                </p>
                            </div>

                            <div className='flex gap-2'>
                                <MyButton
                                    size='md'
                                    variant='ghost'
                                    onClick={goToPreviousPeriod}
                                    disabled={isLoading}
                                    className='!w-auto'>
                                    <NavigateBeforeOutlinedIcon />
                                </MyButton>
                                <MyButton
                                    size='md'
                                    variant='ghost'
                                    onClick={goToToday}
                                    disabled={isLoading}
                                    className='!w-auto gap-2'>
                                    <TodayOutlinedIcon fontSize='small' />
                                    Сегодня
                                </MyButton>
                                <MyButton
                                    size='md'
                                    variant='ghost'
                                    onClick={goToNextPeriod}
                                    disabled={isLoading}
                                    className='!w-auto'>
                                    <NavigateNextOutlinedIcon />
                                </MyButton>
                                {isAdmin && (
                                    <MyButton
                                        size='md'
                                        onClick={() => setIsCreateModalOpen(true)}
                                        className='!w-auto gap-2'>
                                        <AddIcon fontSize='small' />
                                        Создать смену
                                    </MyButton>
                                )}
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className='mb-6 p-4 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>Ошибка загрузки данных: {error}</p>
                            <button
                                onClick={fetchShifts}
                                className='mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm'>
                                Попробовать снова
                            </button>
                        </div>
                    )}

                    <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 overflow-hidden'>
                        {isLoading ? (
                            <div className='flex justify-center items-center py-12'>
                                <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600'></div>
                            </div>
                        ) : (
                            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-0'>
                                {dates.map((date, index) => {
                                    const shiftsForDate = getShiftsForDate(date);
                                    const today = isToday(date);
                                    const weekend = isWeekend(date);

                                    return (
                                        <div
                                            key={index}
                                            className={`
                                                p-4 border-b border-r border-slate-200 min-h-[220px]
                                                ${weekend ? "bg-slate-50/80" : "bg-white"}
                                                ${
                                                    today
                                                        ? "ring-2 ring-blue-500 ring-inset bg-blue-50/50"
                                                        : ""
                                                }
                                                hover:bg-slate-50 transition-colors
                                            `}>
                                            <div
                                                className={`mb-4 ${
                                                    today
                                                        ? "text-blue-700"
                                                        : weekend
                                                        ? "text-red-700"
                                                        : "text-slate-800"
                                                }`}>
                                                <div className='text-base font-semibold'>
                                                    {formatDayHeader(date)}
                                                </div>
                                                <div className='text-sm opacity-80 mt-1'>
                                                    {date.toLocaleDateString("ru-RU", {
                                                        month: "long",
                                                        year: "numeric",
                                                    })}
                                                </div>
                                            </div>
                                            <div className='space-y-3'>
                                                {shiftsForDate.map((shift, shiftIndex) => {
                                                    const status = getShiftStatus(shift);
                                                    const StatusIcon = status.icon;

                                                    return (
                                                        <div
                                                            key={shift.id || shiftIndex}
                                                            className='p-3 rounded-lg bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer'
                                                            onClick={() =>
                                                                handleOpenShiftDetails(shift)
                                                            }>
                                                            <div className='flex items-center justify-between mb-2'>
                                                                <div className='flex items-center gap-2'>
                                                                    <GroupsOutlinedIcon className='w-4 h-4 text-slate-500' />
                                                                    <span className='font-medium text-slate-900 text-sm'>
                                                                        {shift.name || "Смена"}
                                                                    </span>
                                                                </div>
                                                                <StatusIcon
                                                                    className={`w-4 h-4 ${status.color}`}
                                                                />
                                                            </div>
                                                            <div className='space-y-1.5'>
                                                                <div className='flex items-center gap-2'>
                                                                    <ScheduleOutlinedIcon className='w-3 h-3 text-slate-400' />
                                                                    <span className='text-sm text-slate-700'>
                                                                        {formatTime(
                                                                            shift.start_time
                                                                        )}{" "}
                                                                        -{" "}
                                                                        {formatTime(shift.end_time)}
                                                                    </span>
                                                                </div>
                                                                <div className='flex items-center gap-2'>
                                                                    <PersonOutlineOutlinedIcon className='w-3 h-3 text-slate-400' />
                                                                    <span className='text-sm text-slate-700'>
                                                                        {`${shift.supervisor?.first_name} ${shift.supervisor?.last_name}`.trim() ||
                                                                            shift.supervisor?.email}
                                                                    </span>
                                                                </div>
                                                                <div className='flex items-center justify-between'>
                                                                    <div className='flex items-center gap-2'>
                                                                        <BuildOutlinedIcon className='w-3 h-3 text-slate-400' />
                                                                        <span className='text-sm text-slate-600'>
                                                                            {shift.executors
                                                                                ?.length || 0}{" "}
                                                                            сотрудников
                                                                        </span>
                                                                    </div>
                                                                    <span
                                                                        className={`text-sm font-medium ${status.color}`}>
                                                                        {status.status}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>

                                            {shiftsForDate.length === 0 && (
                                                <div className='text-center py-4 text-slate-500 text-sm'>
                                                    Нет рабочих смен
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className='mt-6 bg-white rounded-xl p-4 shadow-sm ring-1 ring-black/5'>
                        <h3 className='text-sm font-semibold text-slate-900 mb-3'>Обозначения</h3>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-slate-700'>
                            <div className='flex items-center gap-3'>
                                <div className='w-4 h-4 bg-blue-500 rounded border-2 border-blue-600'></div>
                                <span>Сегодня</span>
                            </div>
                            <div className='flex items-center gap-3'>
                                <div className='w-4 h-4 bg-slate-100 border border-slate-300 rounded'></div>
                                <span>Выходные</span>
                            </div>
                            <div className='flex items-center gap-3'>
                                <CheckCircleOutlinedIcon className='w-4 h-4 text-green-600' />
                                <span>Смена завершена</span>
                            </div>
                            <div className='flex items-center gap-3'>
                                <ErrorOutlineOutlinedIcon className='w-4 h-4 text-orange-600' />
                                <span>Смена в процессе</span>
                            </div>
                            <div className='flex items-center gap-3'>
                                <ScheduleOutlinedIcon className='w-4 h-4 text-blue-600' />
                                <span>Смена запланирована</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ShiftDetailsModal
                isOpen={isDetailsModalOpen}
                onClose={() => {
                    setIsDetailsModalOpen(false);
                    setSelectedShift(null);
                }}
                shift={selectedShift}
            />
            <EditShiftModal
                isOpen={isEditModalOpen}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setSelectedShift(null);
                }}
                onSuccess={() => {
                    setIsEditModalOpen(false);
                    fetchShifts(); 
                }}
                shift={selectedShift}
            />
            <CreateShiftModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSuccess={() => {
                    setIsCreateModalOpen(false);
                    fetchShifts();
                }}
            />
        </ProtectedRoute>
    );
}
