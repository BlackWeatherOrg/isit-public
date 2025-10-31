export const mockMachineUsage = [
	{
		id: 1,
		date: "2024-01-20",
		shift: "Утренняя",
		operator: "Даниил Наумов",
		production: "Деталь X-123",
		quantity: 150,
		operatingHours: 7.5,
		downtime: 0.5,
		efficiency: 92.5,
	},
	{
		id: 2,
		date: "2024-01-19",
		shift: "Вечерняя",
		operator: "Илья Поверинов",
		production: "Деталь X-122",
		quantity: 145,
		operatingHours: 7.0,
		downtime: 1.0,
		efficiency: 88.3,
	},
	{
		id: 3,
		date: "2024-01-18",
		shift: "Ночная",
		operator: "Ксения Осипова",
		production: "Деталь X-121",
		quantity: 140,
		operatingHours: 6.5,
		downtime: 1.5,
		efficiency: 85.7,
	},
	{
		id: 4,
		date: "2024-01-17",
		shift: "Утренняя",
		operator: "Никита Алавкин",
		production: "Деталь X-120",
		quantity: 155,
		operatingHours: 8.0,
		downtime: 0.0,
		efficiency: 97.2,
	},
];
export const columnsMachines = (router) => [
	{
		field: "name",
		headerName: "Название станка",
		width: 200,
		flex: 1,
		renderCell: (params) => (
			<button
				onClick={() => router.push(`/machines/${params.row.id}`)}
				className='text-slate-900 hover:text-slate-700 underline transition text-left cursor-pointer'>
				{params.value}
			</button>
		),
	},
	{
		field: "model",
		headerName: "Модель",
		width: 180,
		flex: 1,
	},
	{
		field: "serial_number",
		headerName: "Серийный номер",
		width: 180,
		flex: 1,
	},
	{
		field: "status",
		headerName: "Статус",
		width: 130,
		flex: 0.7,
		renderCell: (params) => (
			<span
				className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
					params.value === "Доступна"
						? "bg-emerald-100 text-emerald-800"
						: params.value === "maintenance" || params.value === "На обслуживании"
						? "bg-yellow-100 text-yellow-800"
						: "bg-slate-100 text-slate-800"
				}`}>
				{params.value === "Доступна"
					? "Доступна"
					: params.value === "maintenance" || params.value === "На обслуживании"
					? "На обслуживании"
					: params.value || "Неизвестно"}
			</span>
		),
	},
	{
		field: "department",
		headerName: "Отдел",
		width: 180,
		flex: 1,
	},
	{
		field: "last_used_at",
		headerName: "Последнее использование",
		width: 160,
		flex: 0.8,
		renderCell: (params) => {
			if (!params.value) return "-";
			const date = new Date(params.value);
			return isNaN(date.getTime()) ? "-" : date.toLocaleDateString("ru-RU");
		},
	},
	{
		field: "created_at",
		headerName: "Дата создания",
		width: 130,
		flex: 0.7,
		renderCell: (params) => {
			if (!params.value) return "-";
			const date = new Date(params.value);
			return isNaN(date.getTime()) ? "-" : date.toLocaleDateString("ru-RU");
		},
	},
	{
		field: "updated_at",
		headerName: "Дата обновления",
		width: 130,
		flex: 0.7,
		renderCell: (params) => {
			if (!params.value) return "-";
			const date = new Date(params.value);
			return isNaN(date.getTime()) ? "-" : date.toLocaleDateString("ru-RU");
		},
	},
];

export const mockMachines = [
	{
		id: 1,
		name: "Токарный станок CNC-1",
		model: "DMG MORI CTX 1250",
		status: "active",
		department: "Производство / Цех №1",
		lastUsed: "2024-01-20",
		efficiency: 92.5,
		operator: "Даниил Наумов",
	},
	{
		id: 2,
		name: "Фрезерный станок M-2",
		model: "HAAS VF-2",
		status: "maintenance",
		department: "Производство / Цех №1",
		lastUsed: "2024-01-18",
		efficiency: 88.3,
		operator: "Илья Поверинов",
	},
	{
		id: 3,
		name: "Пресс ПГ-3",
		model: "SCHULER PSE 200",
		status: "active",
		department: "Производство / Цех №2",
		lastUsed: "2024-01-19",
		efficiency: 95.1,
		operator: "Ксения Осипова",
	},
	{
		id: 4,
		name: "Шлифовальный S-4",
		model: "JUNG HF 50",
		status: "inactive",
		department: "Производство / Цех №2",
		lastUsed: "2024-01-15",
		efficiency: 85.7,
		operator: "Никита Алавкин",
	},
	{
		id: 5,
		name: "Сварочный робот R-5",
		model: "KUKA KR 10",
		status: "active",
		department: "Сборочный цех",
		lastUsed: "2024-01-20",
		efficiency: 97.2,
		operator: "Анна Петрова",
	},
];

export const columnsByUsage = (isAdmin) => [
	{
		field: "date",
		headerName: "Дата",
		width: 120,
		editable: isAdmin,
		valueFormatter: (params) => {
			return new Date(params.value).toLocaleDateString("ru-RU");
		},
	},
	{
		field: "shift",
		headerName: "Смена",
		width: 120,
		editable: isAdmin,
		renderCell: (params) => (
			<span
				className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
					params.value === "Утренняя"
						? "bg-blue-100 text-blue-800"
						: params.value === "Вечерняя"
						? "bg-orange-100 text-orange-800"
						: "bg-purple-100 text-purple-800"
				}`}>
				{params.value}
			</span>
		),
	},
	{
		field: "operator",
		headerName: "Оператор",
		width: 180,
		editable: isAdmin,
	},
	{
		field: "production",
		headerName: "Продукция",
		width: 150,
		editable: isAdmin,
	},
	{
		field: "quantity",
		headerName: "Количество",
		width: 120,
		editable: isAdmin,
		type: "number",
	},
	{
		field: "operatingHours",
		headerName: "Часы работы",
		width: 120,
		editable: isAdmin,
		type: "number",
		valueFormatter: (params) => `${params.value}ч`,
	},
	{
		field: "downtime",
		headerName: "Простой",
		width: 100,
		editable: isAdmin,
		type: "number",
		valueFormatter: (params) => `${params.value}ч`,
	},
	{
		field: "efficiency",
		headerName: "Эффективность %",
		width: 140,
		editable: isAdmin,
		type: "number",
		valueFormatter: (params) => `${params.value}%`,
		renderCell: (params) => (
			<span
				className={`font-medium ${
					params.value >= 95 ? "text-emerald-600" : params.value >= 90 ? "text-yellow-600" : "text-red-600"
				}`}>
				{params.value}%
			</span>
		),
	},
];
