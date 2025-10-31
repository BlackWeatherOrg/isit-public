import { useState } from "react";

export const MultiMaterialSelect = ({ options, value, onChange }) => {
    const [selectedMaterials, setSelectedMaterials] = useState([]);

    const handleAddMaterial = materialId => {
        const material = options.find(opt => opt.value === materialId);
        if (material && !selectedMaterials.find(m => m.id === materialId)) {
            const newSelected = [...selectedMaterials, { ...material, quantity: 1 }];
            setSelectedMaterials(newSelected);
            const materialIds = {};
            newSelected.forEach(m => {
                materialIds[m.id] = m.quantity;
            });
            onChange(newSelected);
        }
    };

    const handleRemoveMaterial = materialId => {
        const newSelected = selectedMaterials.filter(m => m.id !== materialId);
        setSelectedMaterials(newSelected);

        const materialIds = {};
        newSelected.forEach(m => {
            materialIds[m.id] = m.quantity;
        });
        onChange(newSelected);
    };

    const handleQuantityChange = (materialId, quantity) => {
        const newSelected = selectedMaterials.map(m =>
            m.id === materialId ? { ...m, quantity: parseInt(quantity) || 1 } : m
        );
        setSelectedMaterials(newSelected);

        const materialIds = {};
        newSelected.forEach(m => {
            materialIds[m.id] = m.quantity;
        });
        onChange(newSelected);
    };

    const availableOptions = options.filter(
        opt => !selectedMaterials.find(m => m.id === opt.value)
    );

    return (
        <div className='space-y-3'>
            <select
                className='w-full p-2 border border-slate-300 rounded-lg text-slate-900'
                onChange={e => handleAddMaterial(e.target.value)}
                value=''>
                <option
                    value=''
                    className='text-slate-900'>
                    Выберите материал...
                </option>
                {availableOptions.map(option => (
                    <option
                        key={option.value}
                        value={option.value}
                        className='text-slate-900'>
                        {option.label}
                    </option>
                ))}
            </select>

            <div className='space-y-2'>
    {selectedMaterials.map(material => (
        <div
            key={material.id}
            className='flex items-center gap-2 p-2 bg-slate-50 rounded-lg'>
            <span className='flex-1 text-slate-900'>{material.label}</span>
            <input
                type='number'
                min='1'
                value={material.quantity}
                onChange={e => handleQuantityChange(material.id, e.target.value)}
                className='w-20 p-1 border border-slate-300 rounded text-slate-900'
                placeholder='Кол-во'
            />
            <button
                type='button'
                onClick={() => handleRemoveMaterial(material.id)}
                className='text-red-600 hover:text-red-800 p-1'>
                ×
            </button>
        </div>
    ))}
</div>
        </div>
    );
};