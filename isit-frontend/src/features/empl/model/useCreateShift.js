import { useState, useEffect } from "react";
import { CreateShift } from "@/entities/shifts/api";
import { getMachines } from "@/entities/machines";

export const useCreateShift = (employeeId, onSuccess) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingMachines, setIsLoadingMachines] = useState(false);
    const [error, setError] = useState(null);
    const [machines, setMachines] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        start_time: "",
        end_time: "",
        shift_type: "",
        production_plan: "",
        target_quantity: "",
        supervisor_id: "",
        machine_ids: [],
    });

    const shiftTypeOptions = [
        { value: "Утренняя", label: "Утренняя" },
        { value: "Дневная", label: "Дневная" },
        { value: "Вечерняя", label: "Вечерняя" },
        { value: "НОЧНАЯ", label: "Ночная" },
    ];

    const openModal = () => {
        setIsOpen(true);
        setError(null);
    };

    const closeModal = () => {
        setIsOpen(false);
        setError(null);
        resetForm();
    };

    const resetForm = () => {
        setFormData({
            name: "",
            description: "",
            start_time: "",
            end_time: "",
            shift_type: "",
            production_plan: "",
            target_quantity: "",
            supervisor_id: "",
            machine_ids: [],
        });
    };

    const fetchMachines = async () => {
        try {
            setIsLoadingMachines(true);
            const machinesData = await getMachines();
            setMachines(machinesData);
        } catch (error) {
            console.error("Ошибка при загрузке машин:", error);
            setError("Не удалось загрузить список машин");
        } finally {
            setIsLoadingMachines(false);
        }
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleMachineSelection = machineId => {
        setFormData(prev => {
            const currentMachines = [...prev.machine_ids];
            const index = currentMachines.indexOf(machineId);

            if (index > -1) {
                currentMachines.splice(index, 1);
            } else {
                currentMachines.push(machineId);
            }

            return {
                ...prev,
                machine_ids: currentMachines,
            };
        });
    };

    const handleSubmit = async e => {
        e.preventDefault();

        if (!employeeId) {
            setError("ID сотрудника не указан");
            return;
        }

        try {
            setIsLoading(true);
            setError(null);

            const shiftData = {
                name: formData.name,
                description: formData.description,
                start_time: formData.start_time
                    ? new Date(formData.start_time).toISOString()
                    : null,
                end_time: formData.end_time ? new Date(formData.end_time).toISOString() : null,
                shift_type: formData.shift_type,
                production_plan: formData.production_plan,
                target_quantity: formData.target_quantity ? parseInt(formData.target_quantity) : 0,
                supervisor_id: formData.supervisor_id || null,
                machine_ids: formData.machine_ids,
                executor_ids: [employeeId],
            };

            Object.keys(shiftData).forEach(key => {
                if (
                    shiftData[key] === null ||
                    shiftData[key] === undefined ||
                    shiftData[key] === ""
                ) {
                    delete shiftData[key];
                }
            });

            await CreateShift(shiftData);

            if (onSuccess) {
                onSuccess();
            }

            closeModal();
        } catch (error) {
            console.error("Ошибка при создании смены:", error);
            setError(error.message || "Ошибка при создании смены");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            fetchMachines();
        }
    }, [isOpen]);

    return {
        isOpen,
        isLoading,
        isLoadingMachines,
        error,
        formData,
        machines,
        shiftTypeOptions,
        openModal,
        closeModal,
        handleInputChange,
        handleMachineSelection,
        handleSubmit,
        resetForm,
    };
};
