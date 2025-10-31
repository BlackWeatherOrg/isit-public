import { useState, useEffect } from "react";
import { patchMaterials, getUnitsMaterials } from "@/entities/material";

export function useEditMaterial(onSuccess) {
    const [formData, setFormData] = useState({
        name: "",
        unit: "",
        current_quantity: "",
        min_quantity: "",
        max_quantity: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [units, setUnits] = useState([]);
    const [isLoadingUnits, setIsLoadingUnits] = useState(false);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const initialize = async () => {
        try {
            setIsLoadingUnits(true);
            const unitsData = await getUnitsMaterials();
            setUnits(unitsData);
        } catch (err) {
            setError(`Ошибка загрузки единиц измерения: ${err.message}`);
        } finally {
            setIsLoadingUnits(false);
        }
    };

    const loadMaterialData = material => {
        setFormData({
            name: material.name || "",
            unit: material.unit || "",
            current_quantity: material.current_quantity?.toString() || "",
            min_quantity: material.min_quantity?.toString() || "",
            max_quantity: material.max_quantity?.toString() || "",
        });
    };

    const handleSubmit = async materialId => {
        if (!formData.name.trim() || !formData.unit) {
            setError("Название и единица измерения обязательны для заполнения");
            return;
        }

        try {
            setIsLoading(true);
            setError(null);
            await patchMaterials(materialId, {
                name: formData.name.trim(),
                unit: formData.unit,
                current_quantity: parseInt(formData.current_quantity) || 0,
                min_quantity: parseInt(formData.min_quantity) || 0,
                max_quantity: parseInt(formData.max_quantity) || 0,
            });
            onSuccess();
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: "",
            unit: "",
            current_quantity: "",
            min_quantity: "",
            max_quantity: "",
        });
        setError(null);
    };

    return {
        formData,
        isLoading,
        error,
        units,
        isLoadingUnits,
        handleInputChange,
        handleSubmit,
        resetForm,
        initialize,
        loadMaterialData,
    };
}
