import { useState } from "react";
import { CreateMachines } from "@/entities/machines/index";
import { getDepart } from "@/entities/profile/api/index";

export const useCreateMachine = (onSuccess) => {
	const [formData, setFormData] = useState({
		name: "",
		model: "",
		serial_number: "",
		status: "",
		department: "",
	});
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const [departments, setDepartments] = useState([]);
	const [isLoadingDepartments, setIsLoadingDepartments] = useState(false);

	const statusOptions = [
		{ value: "Доступна", label: "Доступна" },
		{ value: "Используется", label: "Используется" },
		{ value: "На починке", label: "На починке" },
		{ value: "Сломана", label: "Сломана" },
	];

	const loadDepartments = async () => {
		try {
			setIsLoadingDepartments(true);
			const departData = await getDepart();

			const departmentsWithIds = departData.map((name, index) => ({
				value: name,
				label: name,
			}));

			setDepartments(departmentsWithIds);
		} catch (err) {
			console.error("Ошибка загрузки отделов:", err);
			setError("Не удалось загрузить список отделов");
		} finally {
			setIsLoadingDepartments(false);
		}
	};

	const handleInputChange = (field, value) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!formData.name || !formData.status) {
			setError("Название и статус обязательны для заполнения");
			return;
		}

		try {
			setIsLoading(true);
			setError(null);
			const dataToSend = { ...formData };
			if (!dataToSend.department || dataToSend.department.trim() === "") {
				delete dataToSend.department;
			}
			await CreateMachines(dataToSend);
			onSuccess(); 
			resetForm();
		} catch (error) {
			console.error("Ошибка при создании оборудования:", error);
			setError(error.message);
		} finally {
			setIsLoading(false);
		}
	};

	const resetForm = () => {
		setFormData({
			name: "",
			model: "",
			serial_number: "",
			status: "",
			department: "",
		});
		setError(null);
	};

	const initialize = () => {
		loadDepartments();
	};

	return {
		formData,
		isLoading,
		error,
		departments,
		isLoadingDepartments,
		statusOptions,
		handleInputChange,
		handleSubmit,
		resetForm,
		initialize,
		setError,
	};
};
