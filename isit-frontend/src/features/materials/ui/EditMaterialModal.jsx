import { useState, useEffect } from "react";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { InputField } from "@/shared/ui/auth/InputField";
import { SelectField } from "@/shared/ui/auth/SelectField";
import { Close, Edit, Delete } from "@mui/icons-material";
import { useEditMaterial } from "../model/useEditMaterial";

const EditMaterialModal = ({ isOpen, onClose, material, onDelete, onEdit }) => {
    const [isEditing, setIsEditing] = useState(false);

    const {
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
    } = useEditMaterial(() => {
        setIsEditing(false);
        onEdit();
    });

    useEffect(() => {
        if (isOpen) {
            initialize();
            if (material) {
                loadMaterialData(material);
            }
        }
    }, [isOpen, material]);

    const handleClose = () => {
        resetForm();
        setIsEditing(false);
        onClose();
    };

    const handleSave = () => {
        handleSubmit(material.id);
    };

    const handleCancelEdit = () => {
        if (material) {
            loadMaterialData(material);
        }
        setIsEditing(false);
    };

    const unitOptions = units.map(unit => ({
        value: unit,
        label: unit,
    }));

    if (!isOpen || !material) return null;

    return (
        <div className='fixed inset-0 z-80 bg-black/50 transition-opacity ease-in-out flex items-center justify-center p-4'>
            <div className='bg-white rounded-xl p-6 w-full max-w-2xl max-h-[95vh] overflow-y-auto'>
                <div className='flex justify-between items-start mb-6'>
                    <div>
                        <h2 className='text-2xl font-bold text-slate-900'>
                            {isEditing ? "Редактирование материала" : "Материал"}
                        </h2>
                        <p className='text-sm text-slate-600 mt-1'>ID: {material.id}</p>
                    </div>
                    <button
                        onClick={handleClose}
                        className='text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100 cursor-pointer'>
                        <Close className='w-6 h-6' />
                    </button>
                </div>

                {error && (
                    <div className='mb-4 p-3 rounded-xl bg-red-50 border border-red-200'>
                        <p className='text-sm text-red-600'>{error}</p>
                    </div>
                )}

                <div className='space-y-6'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className='space-y-4'>
                            <div>
                                <label className='block text-sm font-medium text-slate-600 mb-2'>
                                    Название материала
                                </label>
                                {isEditing ? (
                                    <InputField
                                        value={formData.name}
                                        onChange={e => handleInputChange("name", e.target.value)}
                                        placeholder='Введите название материала'
                                        required
                                    />
                                ) : (
                                    <div className='p-3 bg-slate-50 rounded-lg border border-slate-200 min-h-[42px] flex items-center'>
                                        <span className='font-semibold text-slate-900'>
                                            {material.name}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className='block text-sm font-medium text-slate-600 mb-2'>
                                    Единица измерения
                                </label>
                                {isEditing ? (
                                    <SelectField
                                        value={formData.unit}
                                        onChange={e => handleInputChange("unit", e.target.value)}
                                        options={unitOptions}
                                        disabled={isLoadingUnits}
                                        required
                                    />
                                ) : (
                                    <div className='p-3 bg-slate-50 rounded-lg border border-slate-200 min-h-[42px] flex items-center'>
                                        <span className='font-semibold text-slate-900'>
                                            {material.unit}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className='space-y-4'>
                            <div>
                                <label className='block text-sm font-medium text-slate-600 mb-2'>
                                    Текущее количество
                                </label>
                                {isEditing ? (
                                    <InputField
                                        type='number'
                                        value={formData.current_quantity}
                                        onChange={e =>
                                            handleInputChange("current_quantity", e.target.value)
                                        }
                                        placeholder='0'
                                    />
                                ) : (
                                    <div className='p-3 bg-slate-50 rounded-lg border border-slate-200 min-h-[42px] flex items-center'>
                                        <span className='font-semibold text-slate-900'>
                                            {material.current_quantity}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className='block text-sm font-medium text-slate-600 mb-2'>
                                    Минимальное количество
                                </label>
                                {isEditing ? (
                                    <InputField
                                        type='number'
                                        value={formData.min_quantity}
                                        onChange={e =>
                                            handleInputChange("min_quantity", e.target.value)
                                        }
                                        placeholder='0'
                                    />
                                ) : (
                                    <div className='p-3 bg-slate-50 rounded-lg border border-slate-200 min-h-[42px] flex items-center'>
                                        <span className='font-semibold text-slate-900'>
                                            {material.min_quantity}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className='block text-sm font-medium text-slate-600 mb-2'>
                                    Максимальное количество
                                </label>
                                {isEditing ? (
                                    <InputField
                                        type='number'
                                        value={formData.max_quantity}
                                        onChange={e =>
                                            handleInputChange("max_quantity", e.target.value)
                                        }
                                        placeholder='0'
                                    />
                                ) : (
                                    <div className='p-3 bg-slate-50 rounded-lg border border-slate-200 min-h-[42px] flex items-center'>
                                        <span className='font-semibold text-slate-900'>
                                            {material.max_quantity}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className='flex gap-3 justify-end pt-6 border-t border-slate-200'>
                        {isEditing ? (
                            <>
                                <MyButton
                                    variant='ghost'
                                    onClick={handleCancelEdit}
                                    disabled={isLoading}
                                    className='!w-auto min-w-[100px]'>
                                    Отмена
                                </MyButton>
                                <MyButton
                                    onClick={handleSave}
                                    disabled={isLoading || isLoadingUnits}
                                    className='!w-auto min-w-[120px]'>
                                    {isLoading ? "Сохранение..." : "Сохранить"}
                                </MyButton>
                            </>
                        ) : (
                            <>
                                <MyButton
                                    onClick={() => setIsEditing(true)}
                                    className='!w-auto min-w-[120px] flex items-center gap-2'>
                                    <Edit fontSize='small' />
                                    Редактировать
                                </MyButton>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditMaterialModal;
