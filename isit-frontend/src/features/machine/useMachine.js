import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { getMachinesById, patchmMachines } from "@/entities/machines/index";
import { getDepart } from "@/entities/profile/api/index";

export const useMachine = () => {
    const params = useParams();
    const machineId = params.id;
    const isAdmin = useSelector(state => state.auth.isAdmin);

    const [machine, setMachine] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState(null);
    const [saveSuccess, setSaveSuccess] = useState(false);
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

            const departmentOptions = departData.map(name => ({
                value: name,
                label: name,
            }));

            setDepartments(departmentOptions);
        } catch (err) {
            console.error("Ошибка загрузки отделов:", err);
        } finally {
            setIsLoadingDepartments(false);
        }
    };

    const fetchMachine = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const machineData = await getMachinesById(machineId);
            setMachine(machineData);
            setFormData(machineData);
        } catch (error) {
            console.error("Ошибка при получении данных станка:", error);
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (machineId) {
            fetchMachine();
            loadDepartments();
        }
    }, [machineId]);

    const handleEditToggle = () => {
        if (isEditing) {
            setFormData(machine);
            setSaveError(null);
            setSaveSuccess(false);
        }
        setIsEditing(!isEditing);
    };

    const handleSave = async () => {
        try {
            setIsSaving(true);
            setSaveError(null);
            setSaveSuccess(false);

            const { id, created_at, updated_at, ...updateData } = formData;

            await patchmMachines(machineId, updateData);
            setMachine(formData);
            setIsEditing(false);
            setSaveSuccess(true);
            setTimeout(() => setSaveSuccess(false), 3000);
        } catch (error) {
            console.error("Ошибка при сохранении:", error);
            setSaveError(error.message);
        } finally {
            setIsSaving(false);
        }
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleUsageEdit = editModel => {
        console.log("Edited usage:", editModel);
    };

    const formatDate = dateString => {
        if (!dateString) return "-";
        try {
            return new Date(dateString).toLocaleDateString("ru-RU");
        } catch (error) {
            return "-";
        }
    };

    const refetchMachine = () => {
        fetchMachine();
    };

     return {
         machine,
         formData,
         isEditing,
         isLoading,
         error,
         isSaving,
         saveError,
         saveSuccess,
         departments,
         isLoadingDepartments,
         isAdmin,
         machineId,
         statusOptions,
         handleEditToggle,
         handleSave,
         handleInputChange,
         handleUsageEdit,
         formatDate,
         refetchMachine,
         setError,
         setSaveError,
     };
};
