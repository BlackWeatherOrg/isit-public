import { useCallback } from "react";
import { columnMapping } from "./constants";

export const useTaskDragAndDrop = (moveTask) => {
	const handleDragEnd = useCallback(
		async (result) => {
			if (!result.destination) return;

			const sourceColumn = result.source.droppableId;
			const destinationColumn = result.destination.droppableId;
			const taskId = result.draggableId;

			if (sourceColumn !== destinationColumn) {
				try {
					const newColumn = columnMapping[destinationColumn];
					await moveTask(taskId, newColumn);
				} catch (error) {
					console.error("Ошибка при перемещении задачи:", error);
				}
			}
		},
		[moveTask]
	);

	return handleDragEnd;
};
