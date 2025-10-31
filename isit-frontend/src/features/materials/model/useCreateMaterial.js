import { useState, useEffect } from "react";
import { CreateMaterials, getUnitsMaterials } from "@/entities/material";

export function useCreateMaterial(onSuccess) {
    const [formData, setFormData] = useState({
        name: "",
        unit: "",
        min_quantity: 0,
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

    const handleSubmit = async e => {
        e.preventDefault();

        if (!formData.name.trim() || !formData.unit) {
            setError("Название и единица измерения обязательны для заполнения");
            return;
        }

        try {
            setIsLoading(true);
            setError(null);
            await CreateMaterials({
                name: formData.name.trim(),
                unit: formData.unit,
                current_quantity: 0,
                min_quantity: formData.min_quantity,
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
    };
}
