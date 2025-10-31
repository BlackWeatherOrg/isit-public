import { useEffect } from "react";
import { InputField } from "@/shared/ui/auth/InputField";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { SelectField } from "@/shared/ui/auth/SelectField";
import AddIcon from "@mui/icons-material/Add";
import { useCreateMaterial } from "../model/useCreateMaterial";

export function CreateMaterialModal({ isOpen, onClose, onSuccess }) {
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
    } = useCreateMaterial(onSuccess);

    const handleClose = () => {
        resetForm();
        onClose();
    };

    useEffect(() => {
        if (isOpen) {
            initialize();
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const unitOptions = units.map(unit => ({
        value: unit,
        label: unit,
    }));

    return (
        <div className='fixed inset-0 z-80 bg-black/50 transition-opacity ease-in-out flex items-center justify-center p-4'>
            <div className='bg-white rounded-2xl w-full max-w-md'>
                <div className='p-6'>
                    <h2 className='text-xl font-bold text-slate-900 mb-4'>
                        Добавить новый материал
                    </h2>

                    {error && (
                        <div className='mb-4 p-3 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>{error}</p>
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className='space-y-4'>
                        <InputField
                            size='lg'
                            label='Название материала *'
                            name='name'
                            value={formData.name}
                            onChange={e => handleInputChange("name", e.target.value)}
                            placeholder='Введите название материала'
                            required
                        />

                        <SelectField
                            size='lg'
                            label='Единица измерения *'
                            name='unit'
                            value={formData.unit}
                            onChange={e => handleInputChange("unit", e.target.value)}
                            options={unitOptions}
                            disabled={isLoadingUnits}
                            required
                        />

                        <InputField
                            size='lg'
                            label='Минимальное кол-во*'
                            name='min_quantity'
                            value={formData.min_quantity}
                            onChange={e => handleInputChange("min_quantity", e.target.value)}
                            placeholder='Введите мин. количесвто'
                            required
                        />
                        {isLoadingUnits && (
                            <div className='text-sm text-slate-500'>
                                Загрузка единиц измерения...
                            </div>
                        )}

                        <div className='flex gap-3 pt-4'>
                            <MyButton
                                type='submit'
                                size='md'
                                disabled={isLoading || isLoadingUnits}
                                className='flex-1'>
                                <AddIcon fontSize='small' />
                                {isLoading ? "Создание..." : "Создать"}
                            </MyButton>
                            <MyButton
                                type='button'
                                size='md'
                                variant='ghost'
                                onClick={handleClose}
                                disabled={isLoading}
                                className='flex-1'>
                                Отмена
                            </MyButton>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
