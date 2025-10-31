"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { getUserById, patchUser, setUserRole } from "@/entities/users/api";
import { patchShift } from "@/entities/shifts/api";
import { getDepart, getPos } from "@/entities/profile/api";

const formatDateForInput = dateString => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toISOString().split("T")[0];
};

const formatDateForAPI = dateString => {
    if (!dateString) return null;
    return new Date(dateString).toISOString();
};

export const useEmpl = () => {
    const params = useParams();
    const employeeId = params.id;
    const [departments, setDepartments] = useState([]);
    const [positions, setPositions] = useState([]);
    const isAdmin = useSelector(state => state.auth.isAdmin);

    const [employee, setEmployee] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});
    const [shifts, setShifts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState(null);
    const [saveError, setSaveError] = useState(null);
    const [saveSuccess, setSaveSuccess] = useState(false);
    const [createShiftSuccess, setCreateShiftSuccess] = useState(false);
    const fetchEmployee = async () => {
        if (!employeeId) return;
        try {
            setIsLoading(true);
            setError(null);
            const userData = await getUserById(employeeId);
            setEmployee(userData);
            setFormData({
                username: userData.username || "",
                email: userData.email || "",
                telephone: userData.telephone || "",
                first_name: userData.first_name || "",
                last_name: userData.last_name || "",
                middle_name: userData.middle_name || "",
                department: userData.department || "",
                position: userData.position || "",
                hiring_date: formatDateForInput(userData.hiring_date),
                role: userData.role || "",
            });
            setShifts(userData.shifts || []);
        } catch (error) {
            console.error("Ошибка при получении данных пользователя:", error);
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRoleChange = async newRole => {
        try {
            await setUserRole({
                user_id: employeeId,
                new_role: newRole,
            });

            setFormData(prev => ({ ...prev, role: newRole }));
            setEmployee(prev => (prev ? { ...prev, role: newRole } : null));
        } catch (error) {
            console.error("Ошибка изменения роли:", error);
        }
    };

    const handleEditToggle = () => {
        if (isEditing) {
            setFormData({
                username: employee.username || "",
                email: employee.email || "",
                telephone: employee.telephone || "",
                first_name: employee.first_name || "",
                last_name: employee.last_name || "",
                middle_name: employee.middle_name || "",
                department: employee.department || "",
                position: employee.position || "",
                hiring_date: formatDateForInput(employee.hiring_date),
                role: employee.role || "",
            });
            setSaveError(null);
            setSaveSuccess(false);
        }
        setIsEditing(!isEditing);
    };

    const handleSave = async () => {
        if (!employeeId) return;

        try {
            setIsSaving(true);
            setSaveError(null);
            setSaveSuccess(false);

            const dataToSend = {
                email: formData.email,
                username: formData.username,
                first_name: formData.first_name,
                last_name: formData.last_name,
                middle_name: formData.middle_name,
                role: formData.role,
                telephone: formData.telephone,
                department: formData.department,
                position: formData.position,
                hiring_date: formatDateForAPI(formData.hiring_date),
            };

            Object.keys(dataToSend).forEach(key => {
                if (
                    dataToSend[key] === null ||
                    dataToSend[key] === undefined ||
                    dataToSend[key] === ""
                ) {
                    delete dataToSend[key];
                }
            });

            const updatedUser = await patchUser(employeeId, dataToSend);

            setEmployee(updatedUser);
            setIsEditing(false);
            setSaveSuccess(true);

            setTimeout(() => setSaveSuccess(false), 3000);
        } catch (error) {
            console.error("Ошибка при обновлении пользователя:", error);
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
    const handleCreateShiftSuccess = () => {
        setCreateShiftSuccess(true);
        fetchEmployee();
        setTimeout(() => setCreateShiftSuccess(false), 3000);
    };

    const handleShiftEdit = async editData => {
        if (!isAdmin) return;

        try {
            const { shiftId, changes } = editData;
            console.log("Updating shift:", shiftId, changes);

            await patchShift(shiftId, changes);

            setShifts(prevShifts =>
                prevShifts.map(shift => (shift.id === shiftId ? { ...shift, ...changes } : shift))
            );

            setSaveSuccess(true);
            setTimeout(() => setSaveSuccess(false), 3000);
        } catch (error) {
            console.error("Ошибка при обновлении смены:", error);
            setSaveError(`Ошибка обновления смены: ${error.message}`);
            fetchEmployee();
        }
    };

    const clearErrors = () => {
        setError(null);
        setSaveError(null);
        setSaveSuccess(false);
    };

    const refetchEmployee = () => {
        fetchEmployee();
    };

    useEffect(() => {
        fetchEmployee();
    }, [employeeId]);

    const loadOptions = async () => {
        try {
            const [departData, posData] = await Promise.all([getDepart(), getPos()]);

            const departmentsWithIds = departData.map((name, index) => ({
                id: name,
                name: name,
            }));

            const positionsWithIds = posData.map((name, index) => ({
                id: name,
                name: name,
            }));

            setDepartments(departmentsWithIds);
            setPositions(positionsWithIds);
        } catch (err) {
            console.error("Ошибка загрузки опций:", err);
        }
    };

    useEffect(() => {
        fetchEmployee();
        loadOptions();
    }, [employeeId]);

    const getDepartmentOptions = () => [
        { value: "", label: "—" },
        ...departments.map(dept => ({
            value: dept.id,
            label: dept.name,
        })),
    ];

    const getPositionOptions = () => [
        { value: "", label: "—" },
        ...positions.map(pos => ({
            value: pos.id,
            label: pos.name,
        })),
    ];
    return {
        employeeId,
        isAdmin,
        employee,
        isEditing,
        formData,
        shifts,
        isLoading,
        isSaving,
        error,
        saveError,
        saveSuccess,
        createShiftSuccess,
        handleCreateShiftSuccess,
        handleEditToggle,
        handleSave,
        handleInputChange,
        handleShiftEdit,
        clearErrors,
        departments,
        handleRoleChange,
        positions,
        getDepartmentOptions,
        getPositionOptions,
        refetchEmployee,
        formatDateForInput,
    };
};
