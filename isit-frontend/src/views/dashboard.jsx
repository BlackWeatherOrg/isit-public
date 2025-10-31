"use client";
import { useEffect, useMemo, useState } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import { SelectField } from "@/shared/ui/auth/SelectField";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ScheduleIcon from "@mui/icons-material/Schedule";
import InventoryIcon from "@mui/icons-material/Inventory";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { getManyDash } from "@/entities/dashboard/api";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const ruFmt = new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
});
const toRu = iso => {
    const d = new Date(iso);
    return Number.isFinite(d.valueOf()) ? ruFmt.format(d) : iso;
};
const parseISO = s => new Date(s + "T00:00:00");
const between = (d, start, end) => (!start || d >= start) && (!end || d <= end);

const safeNum = v => (isNaN(Number(v)) ? 0 : Number(v));
const safeSum = arr => (Array.isArray(arr) ? arr.reduce((a, b) => a + safeNum(b), 0) : 0);
const safeAt = (arr, i, fallback = 0) =>
    Array.isArray(arr) && i < arr.length ? safeNum(arr[i]) : fallback;
const pct = (num, den) => (den > 0 ? (num / den) * 100 : 0);

const normalizePVF = block => ({
    days: Array.isArray(block?.days) ? block.days : [],
    planned: Array.isArray(block?.planned) ? block.planned.map(safeNum) : [],
    actual: Array.isArray(block?.actual) ? block.actual.map(safeNum) : [],
});

const filterPVFByDate = (pvf, startISO, endISO) => {
    const start = startISO ? parseISO(startISO) : null;
    const end = endISO ? parseISO(endISO) : null;
    const idxs = [];
    pvf.days.forEach((s, i) => {
        const d = parseISO(s);
        if (Number.isFinite(d.valueOf()) && between(d, start, end)) idxs.push(i);
    });
    return {
        days: idxs.map(i => pvf.days[i]),
        planned: idxs.map(i => pvf.planned[i]),
        actual: idxs.map(i => pvf.actual[i]),
    };
};

export default function DashboardPage() {
    const [scope, setScope] = useState("all"); 
    const [startDate, setStartDate] = useState(null); 
    const [endDate, setEndDate] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [api, setApi] = useState(null);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                setLoading(true);
                setError("");
                const data = await getManyDash();
                if (!mounted) return;
                setApi(data);
                const all = normalizePVF(data?.plan_vs_fact);
                if (all.days.length > 0) {
                    setStartDate(all.days[0]); 
                    setEndDate(all.days[all.days.length - 1]);
                }
            } catch (e) {
                setError(e?.message || "Не удалось получить данные дашбордов");
            } finally {
                if (mounted) setLoading(false);
            }
        })();
        return () => {
            mounted = false;
        };
    }, []);

    const pvf_all = useMemo(() => normalizePVF(api?.plan_vs_fact), [api]);
    const pvf_ext = useMemo(() => normalizePVF(api?.plan_vs_fact_extracting), [api]);
    const pvf_proc = useMemo(() => normalizePVF(api?.plan_vs_fact_processing), [api]);
    const pvf_corp = useMemo(() => normalizePVF(api?.plan_vs_fact_corporate), [api]);

    const basePVF = useMemo(() => {
        switch (scope) {
            case "extracting":
                return pvf_ext;
            case "processing":
                return pvf_proc;
            case "corporate":
                return pvf_corp;
            default:
                return pvf_all;
        }
    }, [scope, pvf_all, pvf_ext, pvf_proc, pvf_corp]);

    const currentPVF = useMemo(
        () => filterPVFByDate(basePVF, startDate, endDate),
        [basePVF, startDate, endDate]
    );

    const productionChartData = useMemo(() => {
        const labels = currentPVF.days.map(toRu);
        const planned = currentPVF.planned;
        const actual = currentPVF.actual;

        return {
            labels,
            datasets: [
                {
                    label: "Плановый объем",
                    data: planned,
                    borderColor: "rgb(59, 130, 246)",
                    backgroundColor: "rgba(59, 130, 246, 0.1)",
                    tension: 0.4,
                    fill: true,
                    borderWidth: 2,
                },
                {
                    label: "Фактический объем",
                    data: actual,
                    borderColor: "rgb(16, 185, 129)",
                    backgroundColor: "rgba(16, 185, 129, 0.1)",
                    tension: 0.4,
                    fill: true,
                    borderWidth: 2,
                },
            ],
        };
    }, [currentPVF]);

    const completionRateData = useMemo(() => {
        const labels = currentPVF.days.map(toRu);
        const data = labels.map((_, i) => {
            const p = safeAt(currentPVF.planned, i, 0);
            const a = safeAt(currentPVF.actual, i, 0);
            return Number(pct(a, p).toFixed(1));
        });
        return {
            labels,
            datasets: [
                {
                    label: "Выполнение плана (%)",
                    data,
                    borderColor: "rgb(139, 92, 246)",
                    backgroundColor: "rgba(139, 92, 246, 0.1)",
                    tension: 0.4,
                    borderWidth: 2,
                    fill: true,
                },
            ],
        };
    }, [currentPVF]);

    const requestsQueue = useMemo(() => {
        const rq = api?.material_requests_queue || {};
        const pending = safeNum(rq?.current_requests?.pending || 0);
        const rejected = safeNum(rq?.current_requests?.rejected || 0);
        const completed = safeNum(rq?.current_requests?.completed || 0);
        const overdue = safeNum(rq?.overdue_requests?.pending || 0);
        return {
            confirm: pending,
            rejected, 
            assembling: 0, 
            inTransit: 0, 
            shipped: completed, 
            delivered: 0, 
            overdue, 
        };
    }, [api]);

    const requestsQueueData = useMemo(
        () => ({
            labels: [
                "На подтверждении",
                "Отвергнуто",
                "В процессе сборки",
                "В пути",
                "Отгружено",
                "Доставлено",
            ],
            datasets: [
                {
                    data: [
                        requestsQueue.confirm,
                        requestsQueue.rejected,
                        requestsQueue.assembling,
                        requestsQueue.inTransit,
                        requestsQueue.shipped,
                        requestsQueue.delivered,
                    ],
                    backgroundColor: [
                        "rgba(59, 130, 246, 0.8)", 
                        "rgba(239, 68, 68, 0.8)", 
                        "rgba(245, 158, 11, 0.8)",
                        "rgba(99, 102, 241, 0.8)", 
                        "rgba(16, 185, 129, 0.8)", 
                        "rgba(34, 197, 94, 0.8)",
                    ],
                    borderWidth: 1,
                    borderColor: "#fff",
                },
            ],
        }),
        [requestsQueue]
    );

    const topDeficit = useMemo(() => {
        const arr = Array.isArray(api?.top_deficit_positions) ? api.top_deficit_positions : [];
        return [...arr].sort((a, b) => safeNum(b.deficit) - safeNum(a.deficit)).slice(0, 5);
    }, [api]);

    const productionStats = useMemo(() => {
        const totalPlanned = safeSum(currentPVF.planned);
        const totalActual = safeSum(currentPVF.actual);
        const completionRate = pct(totalActual, totalPlanned);
        const delta = Math.round(totalActual - totalPlanned);
        return {
            totalPlanned,
            totalActual,
            completionRate: completionRate.toFixed(1),
            delta,
        };
    }, [currentPVF]);

    const departmentPerformance = useMemo(() => {
        const exP = safeSum(pvf_ext.planned);
        const exA = safeSum(pvf_ext.actual);
        const prP = safeSum(pvf_proc.planned);
        const prA = safeSum(pvf_proc.actual);
        const coP = safeSum(pvf_corp.planned);
        const coA = safeSum(pvf_corp.actual);
        return [
            { department: "Добывающий", completion: Number(pct(exA, exP).toFixed(1)) },
            { department: "Перерабатывающий", completion: Number(pct(prA, prP).toFixed(1)) },
            { department: "Корпоративный", completion: Number(pct(coA, coP).toFixed(1)) },
        ];
    }, [pvf_ext, pvf_proc, pvf_corp]);

    const directorSummary = useMemo(() => {
        const productionPlanCompletion = productionStats.completionRate;
        const criticalStockItems = safeNum(api?.deficit_amount || 0);
        return { productionPlanCompletion, criticalStockItems, departmentPerformance };
    }, [api, productionStats, departmentPerformance]);

    const departmentPerformanceData = useMemo(
        () => ({
            labels: departmentPerformance.map(d => d.department),
            datasets: [
                {
                    label: "Выполнение плана (%)",
                    data: departmentPerformance.map(d => d.completion),
                    backgroundColor: [
                        "rgba(16, 185, 129, 0.8)",
                        "rgba(59, 130, 246, 0.8)",
                        "rgba(245, 158, 11, 0.8)",
                    ],
                    borderColor: [
                        "rgba(16, 185, 129, 1)",
                        "rgba(59, 130, 246, 1)",
                        "rgba(245, 158, 11, 1)",
                    ],
                    borderWidth: 1,
                },
            ],
        }),
        [departmentPerformance]
    );

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "top" } },
        interaction: { intersect: false, mode: "index" },
    };

    const statsCards = useMemo(() => {
        const trendUp = productionStats.delta >= 0;
        return [
            {
                title: "Выполнение плана",
                value: `${productionStats.completionRate}%`,
                change: `${trendUp ? "+" : ""}${productionStats.delta}`,
                trend: trendUp ? "up" : "down",
                description: `План: ${productionStats.totalPlanned} | Факт: ${productionStats.totalActual}`,
                icon: trendUp ? TrendingUpIcon : TrendingDownIcon,
                color: trendUp ? "text-emerald-600" : "text-red-600",
            },
            {
                title: "Критические остатки",
                value: directorSummary.criticalStockItems,
                change:
                    directorSummary.criticalStockItems > 10
                        ? "+2"
                        : directorSummary.criticalStockItems > 5
                        ? "+1"
                        : "-1",
                trend: directorSummary.criticalStockItems > 8 ? "up" : "down",
                description: "Позиций ниже минимума",
                icon: WarningAmberIcon,
                color: "text-amber-600",
            },
            {
                title: "Заявки (на подтверждении)",
                value: requestsQueue.confirm,
                change:
                    requestsQueue.confirm > 15 ? "+3" : requestsQueue.confirm > 10 ? "+1" : "-2",
                trend: requestsQueue.confirm > 15 ? "up" : "down",
                description: "Статус: На подтверждении",
                icon: ScheduleIcon,
                color: requestsQueue.confirm > 15 ? "text-amber-600" : "text-blue-600",
            },
            {
                title: "Просроченные",
                value: requestsQueue.overdue,
                change: requestsQueue.overdue > 5 ? "+2" : requestsQueue.overdue > 2 ? "+1" : "-1",
                trend: requestsQueue.overdue > 3 ? "up" : "down",
                description: "Заявки с истекшим сроком",
                icon: InventoryIcon,
                color: requestsQueue.overdue > 3 ? "text-red-600" : "text-amber-600",
            },
        ];
    }, [productionStats, directorSummary, requestsQueue]);

    return (
        <ProtectedRoute>
            <div className='min-h-[calc(100vh-64px)] bg-slate-50/30'>
                <div className='mx-auto max-w-7xl p-6'>
                    <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                        <div>
                            <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
                                Производственный дашборд
                            </h1>
                            <p className='mt-1 text-sm text-slate-600'>
                                Мониторинг план/факт и состояния складов
                            </p>
                        </div>

                        <div className='flex gap-3 flex-wrap sm:justify-end'>
                            <SelectField
                                size='md'
                                value={scope}
                                onChange={e => setScope(e.target.value)}
                                options={[
                                    { value: "all", label: "Общий срез" },
                                    { value: "extracting", label: "Добывающий" },
                                    { value: "processing", label: "Перерабатывающий" },
                                    { value: "corporate", label: "Корпоративный" },
                                ]}
                                icon={CalendarTodayIcon}
                                className='w-56 text-slate-900'
                            />
                            <input
                                type='date'
                                value={startDate || ""}
                                onChange={e => setStartDate(e.target.value || null)}
                                className='h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-500'
                            />
                            <input
                                type='date'
                                value={endDate || ""}
                                onChange={e => setEndDate(e.target.value || null)}
                                className='h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-500'
                            />
                        </div>
                    </div>

                    {loading && (
                        <div className='rounded-2xl border border-slate-200 bg-white p-6 text-slate-600'>
                            Загружаю данные…
                        </div>
                    )}
                    {!!error && !loading && (
                        <div className='rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700'>
                            {error}
                        </div>
                    )}

                    {!loading && !error && (
                        <>
                            <div className='grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4'>
                                {statsCards.map((card, index) => (
                                    <div
                                        key={index}
                                        className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6 hover:shadow-md transition-shadow'>
                                        <div className='flex items-center justify-between mb-2'>
                                            <card.icon className={`text-lg ${card.color}`} />
                                            <span
                                                className={`text-xs font-medium ${
                                                    card.trend === "up" &&
                                                    (card.title === "Критические остатки" ||
                                                        card.title === "Просроченные")
                                                        ? "text-red-600"
                                                        : card.trend === "up"
                                                        ? "text-emerald-600"
                                                        : "text-red-600"
                                                }`}>
                                                {card.change}
                                            </span>
                                        </div>
                                        <p className='text-2xl font-bold text-slate-900 mb-1'>
                                            {card.value}
                                        </p>
                                        <p className='text-sm font-medium text-slate-600 mb-1'>
                                            {card.title}
                                        </p>
                                        <p className='text-xs text-slate-500'>{card.description}</p>
                                    </div>
                                ))}
                            </div>

                            <div className='grid grid-cols-1 gap-6 lg:grid-cols-2 mb-8'>
                                <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                                    <h3 className='text-lg font-semibold text-slate-900 mb-4'>
                                        Плановые vs Фактические объемы производства
                                    </h3>
                                    <div className='h-80'>
                                        <Line
                                            data={productionChartData}
                                            options={chartOptions}
                                        />
                                    </div>
                                </div>

                                <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                                    <h3 className='text-lg font-semibold text-slate-900 mb-4'>
                                        Процент выполнения плана производства
                                    </h3>
                                    <div className='h-80'>
                                        <Line
                                            data={completionRateData}
                                            options={{
                                                ...chartOptions,
                                                scales: {
                                                    y: {
                                                        beginAtZero: true,
                                                        max: 200,
                                                        ticks: {
                                                            callback: function (value) {
                                                                return value + "%";
                                                            },
                                                        },
                                                        grid: { color: "rgba(0, 0, 0, 0.1)" },
                                                    },
                                                    x: { grid: { color: "rgba(0, 0, 0, 0.1)" } },
                                                },
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className='grid grid-cols-1 gap-6 lg:grid-cols-2 mb-8'>
                                <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                                    <div className='flex items-center justify-between mb-4'>
                                        <h3 className='text-lg font-semibold text-slate-900'>
                                            Топ дефицитных позиций на складах
                                        </h3>
                                        <span className='text-xs px-2 py-1 rounded bg-slate-100 text-slate-600'>
                                            Всего критических: {safeNum(api?.deficit_amount || 0)}
                                        </span>
                                    </div>
                                    <div className='space-y-3'>
                                        {topDeficit.length === 0 && (
                                            <div className='text-slate-500 text-sm'>
                                                Нет дефицитных позиций
                                            </div>
                                        )}
                                        {topDeficit.map(item => {
                                            const balance = safeNum(item.current_quantity);
                                            const threshold = safeNum(item.min_quantity);
                                            const deficit = safeNum(
                                                item.deficit || Math.max(threshold - balance, 0)
                                            );
                                            const severity =
                                                deficit > 20
                                                    ? "high"
                                                    : deficit > 10
                                                    ? "medium"
                                                    : "low";
                                            return (
                                                <div
                                                    key={item.id}
                                                    className={`flex items-center justify-between p-3 rounded-lg border ${
                                                        severity === "high"
                                                            ? "bg-red-50 border-red-200"
                                                            : severity === "medium"
                                                            ? "bg-amber-50 border-amber-200"
                                                            : "bg-blue-50 border-blue-200"
                                                    }`}>
                                                    <div className='flex-1'>
                                                        <p className='font-medium text-slate-900'>
                                                            {item.name}
                                                        </p>
                                                        <p className='text-sm text-slate-600'>
                                                            Мин. остаток: {threshold}{" "}
                                                            {item.unit || ""}
                                                        </p>
                                                    </div>
                                                    <div className='text-right'>
                                                        <p
                                                            className={`font-medium ${
                                                                severity === "high"
                                                                    ? "text-red-600"
                                                                    : severity === "medium"
                                                                    ? "text-amber-600"
                                                                    : "text-blue-600"
                                                            }`}>
                                                            {balance} / {threshold}{" "}
                                                            {item.unit || ""}
                                                        </p>
                                                        <p
                                                            className={`text-sm ${
                                                                severity === "high"
                                                                    ? "text-red-500"
                                                                    : severity === "medium"
                                                                    ? "text-amber-500"
                                                                    : "text-blue-500"
                                                            }`}>
                                                            Дефицит: {deficit} {item.unit || ""}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                                    <div className='flex items-center justify-between mb-2'>
                                        <h3 className='text-lg font-semibold text-slate-900'>
                                            Статус заявок на материалы
                                        </h3>
                                        <span
                                            className={`text-xs px-2 py-1 rounded ${
                                                requestsQueue.overdue > 0
                                                    ? "bg-red-100 text-red-700"
                                                    : "bg-slate-100 text-slate-600"
                                            }`}
                                            title='Просрочено (count из overdue_requests.pending)'>
                                            Просрочено: {requestsQueue.overdue}
                                        </span>
                                    </div>
                                    <div className='h-80'>
                                        <Doughnut
                                            data={requestsQueueData}
                                            options={{
                                                responsive: true,
                                                maintainAspectRatio: false,
                                                plugins: {
                                                    legend: { position: "bottom" },
                                                    tooltip: {
                                                        callbacks: {
                                                            label: function (context) {
                                                                const label = context.label || "";
                                                                const value = context.parsed;
                                                                const total =
                                                                    context.dataset.data.reduce(
                                                                        (a, b) => a + b,
                                                                        0
                                                                    );
                                                                const percentage =
                                                                    total > 0
                                                                        ? Math.round(
                                                                              (value / total) * 100
                                                                          )
                                                                        : 0;
                                                                return `${label}: ${value} (${percentage}%)`;
                                                            },
                                                        },
                                                    },
                                                },
                                                cutout: "50%",
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className='bg-white rounded-2xl shadow-sm ring-1 ring-black/5 p-6'>
                                <h3 className='text-lg font-semibold text-slate-900 mb-4'>
                                    Сводка для руководства
                                </h3>
                                <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
                                    <div className='text-center p-4 bg-slate-50 rounded-lg'>
                                        <div className='text-4xl font-bold text-slate-900 mb-2'>
                                            {directorSummary.productionPlanCompletion}%
                                        </div>
                                        <p className='text-sm text-slate-600'>
                                            Общее выполнение плана производства
                                        </p>
                                        <div
                                            className={`text-xs mt-2 ${
                                                parseFloat(
                                                    directorSummary.productionPlanCompletion
                                                ) >= 95
                                                    ? "text-emerald-600"
                                                    : parseFloat(
                                                          directorSummary.productionPlanCompletion
                                                      ) >= 85
                                                    ? "text-amber-600"
                                                    : "text-red-600"
                                            }`}>
                                            {parseFloat(directorSummary.productionPlanCompletion) >=
                                            95
                                                ? "Отлично"
                                                : parseFloat(
                                                      directorSummary.productionPlanCompletion
                                                  ) >= 85
                                                ? "Удовлетворительно"
                                                : "Требует внимания"}
                                        </div>
                                    </div>

                                    <div className='text-center p-4 bg-slate-50 rounded-lg'>
                                        <div
                                            className={`text-4xl font-bold mb-2 ${
                                                directorSummary.criticalStockItems > 10
                                                    ? "text-red-600"
                                                    : directorSummary.criticalStockItems > 5
                                                    ? "text-amber-600"
                                                    : "text-emerald-600"
                                            }`}>
                                            {directorSummary.criticalStockItems}
                                        </div>
                                        <p className='text-sm text-slate-600'>
                                            Критических остатков на складах
                                        </p>
                                        <div className='text-xs mt-2 text-slate-500'>
                                            Текущая ситуация
                                        </div>
                                    </div>

                                    <div className='h-48'>
                                        <Bar
                                            data={departmentPerformanceData}
                                            options={{
                                                responsive: true,
                                                maintainAspectRatio: false,
                                                plugins: { legend: { display: false } },
                                                scales: {
                                                    y: {
                                                        beginAtZero: true,
                                                        max: 100,
                                                        ticks: {
                                                            callback: function (value) {
                                                                return value + "%";
                                                            },
                                                        },
                                                        grid: { color: "rgba(0, 0, 0, 0.1)" },
                                                    },
                                                    x: { grid: { display: false } },
                                                },
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </ProtectedRoute>
    );
}
