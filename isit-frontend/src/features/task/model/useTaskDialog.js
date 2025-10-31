import { useState, useCallback } from "react";
import { columnMapping } from "./constants";

export const useTaskDialog = () => {
	const [isDialogOpen, setIsDialogOpen] = useState(false);
	const [editingTask, setEditingTask] = useState(null);
	const [newTask, setNewTask] = useState({
		title: "",
		description: "",
		column: "Запланировано",
		priority: "Средний",
		deadline: "",
		assignee_id: "",
	});

	const openCreateDialog = useCallback(() => {
		setEditingTask(null);
		setNewTask({
			title: "",
			description: "",
			column: "Запланировано",
			priority: "Средний",
			deadline: "",
			assignee_id: "",
		});
		setIsDialogOpen(true);
	}, []);

	const closeDialog = useCallback(() => {
		setIsDialogOpen(false);
		setEditingTask(null);
	}, []);

	const handleEditTask = useCallback((task, columnId) => {
		setEditingTask(task);
		setNewTask({
			title: task.title ? task.title.slice(0, 50) : "", 
			description: task.description ? task.description.slice(0, 200) : "", 
			column: columnMapping[columnId] || "Запланировано",
			priority: task.priority || "Средний",
			deadline: task.deadline ? task.deadline.split("T")[0] : "",
			assignee_id: task.assignee_id || "",
		});
		setIsDialogOpen(true);
	}, []);

	return {
		isDialogOpen,
		editingTask,
		newTask,
		setNewTask,
		openCreateDialog,
		closeDialog,
		handleEditTask,
	};
};
