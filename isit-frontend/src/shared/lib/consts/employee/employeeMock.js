export const mockEmployees = [
	{
		id: 1,
		fullName: "Даниил Наумов",
		email: "dan.naumov@example.com",
		department: "Производство / Цех №1",
		position: "Инженер-технолог",
		phone: "+7 (999) 123-45-67",
		status: "active",
		hireDate: "2023-01-15",
	},
	{
		id: 2,
		fullName: "Илья Поверинов",
		email: "ilya.p@example.com",
		department: "IT отдел",
		position: "Frontend разработчик",
		phone: "+7 (999) 123-45-68",
		status: "active",
		hireDate: "2023-03-20",
	},
	{
		id: 3,
		fullName: "Ксения Осипова",
		email: "ksenia.o@example.com",
		department: "Бизнес-аналитика",
		position: "Бизнес-аналитик",
		phone: "+7 (999) 123-45-69",
		status: "active",
		hireDate: "2022-11-10",
	},
	{
		id: 4,
		fullName: "Никита Алавкин",
		email: "nikita.a@example.com",
		department: "Управление проектами",
		position: "Project-менеджер",
		phone: "+7 (999) 123-45-70",
		status: "inactive",
		hireDate: "2022-09-05",
	},
	{
		id: 5,
		fullName: "Анна Петрова",
		email: "anna.p@example.com",
		department: "Производство / Цех №2",
		position: "Мастер смены",
		phone: "+7 (999) 123-45-71",
		status: "active",
		hireDate: "2023-05-12",
	},
	{
		id: 6,
		fullName: "Сергей Иванов",
		email: "sergey.i@example.com",
		department: "Логистика",
		position: "Логист",
		phone: "+7 (999) 123-45-72",
		status: "active",
		hireDate: "2023-02-28",
	},
];

export const columns = (router)=>[
	{
		field: "fullName",
		headerName: "ФИО",
		width: 200,
		flex: 1,
		renderCell: (params) => (
			<button
				onClick={() => router.push(`/employee/${params.row.id}`)}
				className='text-slate-900 hover:text-slate-700 underline transition text-left cursor-pointer'>
				{params.value}
			</button>
		),
	},
	{
		field: "email",
		headerName: "Email",
		width: 200,
		flex: 1,
	},
	{
		field: "department",
		headerName: "Отдел",
		width: 180,
		flex: 1,
	},
	{
		field: "position",
		headerName: "Должность",
		width: 180,
		flex: 1,
	},
	{
		field: "phone",
		headerName: "Телефон",
		width: 150,
		flex: 1,
	},
	{
		field: "status",
		headerName: "Статус",
		width: 120,
		flex: 0.5,
		renderCell: (params) => (
			<span
				className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
					params.value === "active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-800"
				}`}>
				{params.value === "active" ? "Активен" : "Неактивен"}
			</span>
		),
	},
	{
		field: "hireDate",
		headerName: "Дата найма",
		width: 130,
		flex: 0.8,
		valueFormatter: (params) => {
			return new Date(params.value).toLocaleDateString("ru-RU");
		},
	},
];