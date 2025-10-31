// export const columns = [
// 		{
// 			field: "name",
// 			headerName: "Название станка",
// 			width: 200,
// 			flex: 1,
// 			renderCell: (params) => (
// 				<button
// 					onClick={() => router.push(`/machines/${params.row.id}`)}
// 					className='text-slate-900 hover:text-slate-700 underline transition text-left'>
// 					{params.value}
// 				</button>
// 			),
// 		},
// 		{
// 			field: "model",
// 			headerName: "Модель",
// 			width: 180,
// 			flex: 1,
// 		},
// 		{
// 			field: "status",
// 			headerName: "Статус",
// 			width: 130,
// 			flex: 0.7,
// 			renderCell: (params) => (
// 				<span
// 					className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
// 						params.value === "active"
// 							? "bg-emerald-100 text-emerald-800"
// 							: params.value === "maintenance"
// 							? "bg-yellow-100 text-yellow-800"
// 							: "bg-slate-100 text-slate-800"
// 					}`}>
// 					{params.value === "active" ? "Активен" : params.value === "maintenance" ? "На обслуживании" : "Неактивен"}
// 				</span>
// 			),
// 		},
// 		{
// 			field: "department",
// 			headerName: "Отдел",
// 			width: 180,
// 			flex: 1,
// 		},
// 		{
// 			field: "lastUsed",
// 			headerName: "Последнее использование",
// 			width: 160,
// 			flex: 0.8,
// 			valueFormatter: (params) => {
// 				return new Date(params.value).toLocaleDateString("ru-RU");
// 			},
// 		},
// 		{
// 			field: "efficiency",
// 			headerName: "Эффективность",
// 			width: 130,
// 			flex: 0.7,
// 			valueFormatter: (params) => `${params.value}%`,
// 			renderCell: (params) => (
// 				<span
// 					className={`font-medium ${
// 						params.value >= 95 ? "text-emerald-600" : params.value >= 90 ? "text-yellow-600" : "text-red-600"
// 					}`}>
// 					{params.value}%
// 				</span>
// 			),
// 		},
// 	];