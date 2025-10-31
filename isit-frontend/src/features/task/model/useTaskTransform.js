
import { useCallback } from "react";

export const useTaskTransform = (getTasksByColumn) => {
	const transformTasksForUI = useCallback(() => {
		const backendTasksByColumn = getTasksByColumn();

		return {
			planned: backendTasksByColumn["Запланировано"] || [],
			inProgress: backendTasksByColumn["В работе"] || [],
			inReview: backendTasksByColumn["На проверке"] || [],
			done: backendTasksByColumn["Готово"] || [],
		};
	}, [getTasksByColumn]);

	return transformTasksForUI;
};
