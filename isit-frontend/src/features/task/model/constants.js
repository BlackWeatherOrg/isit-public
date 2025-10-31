export const columnMapping = {
	planned: "Запланировано",
	inProgress: "В работе",
	inReview: "На проверке",
	done: "Готово",
};

export const columns = {
	planned: { title: "Запланировано", color: "bg-slate-100" },
	inProgress: { title: "В работе", color: "bg-blue-50" },
	inReview: { title: "На проверке", color: "bg-orange-50" },
	done: { title: "Готово", color: "bg-emerald-50" },
};


export const getPriorityColor = (priority) => {
	const priorityMap = {
		Низкий: "bg-emerald-100 text-emerald-800 border-emerald-200",
		Средний: "bg-yellow-100 text-yellow-800 border-yellow-200",
		Высокий: "bg-orange-100 text-orange-800 border-orange-200",
		Критический: "bg-red-100 text-red-800 border-red-200",
	};
	return priorityMap[priority] || "bg-slate-100 text-slate-800 border-slate-200";
};

export const getPriorityText = (priority) => priority;
