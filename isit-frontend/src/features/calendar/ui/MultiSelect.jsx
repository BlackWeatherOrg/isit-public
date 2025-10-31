import { useState } from "react";

export const MultiSelect = ({ options, selectedValues, onChange, placeholder }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");

    const filteredOptions = options.filter(option =>
        option.label.toLowerCase().includes(search.toLowerCase())
    );

    const toggleOption = value => {
        const newSelected = selectedValues.includes(value)
            ? selectedValues.filter(v => v !== value)
            : [...selectedValues, value];
        onChange(newSelected);
    };

    const removeOption = value => {
        const newSelected = selectedValues.filter(v => v !== value);
        onChange(newSelected);
    };

    return (
        <div className='relative'>
            <div
                className='w-full p-2 border border-slate-300 rounded-lg text-slate-900 min-h-[42px] flex flex-wrap gap-1 cursor-pointer bg-white'
                onClick={() => setIsOpen(!isOpen)}>
                {selectedValues.length === 0 ? (
                    <span className='text-slate-500'>{placeholder}</span>
                ) : (
                    selectedValues.map(value => {
                        const option = options.find(opt => opt.value === value);
                        return (
                            <span
                                key={value}
                                className='bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm flex items-center gap-1'>
                                {option?.label}
                                <button
                                    type='button'
                                    onClick={e => {
                                        e.stopPropagation();
                                        removeOption(value);
                                    }}
                                    className='text-blue-600 hover:text-blue-800'>
                                    ×
                                </button>
                            </span>
                        );
                    })
                )}
            </div>

            {isOpen && (
                <div className='absolute z-10 w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg max-h-60 overflow-y-auto'>
                    <div className='p-2 border-b border-slate-200 bg-white'>
                        <input
                            type='text'
                            placeholder='Поиск...'
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className='w-full p-1 border border-slate-300 rounded text-sm text-slate-900 bg-white'
                            onClick={e => e.stopPropagation()}
                        />
                    </div>

                    <div className='py-1 bg-white'>
                        {filteredOptions.map(option => (
                            <div
                                key={option.value}
                                className={`px-3 py-2 cursor-pointer hover:bg-slate-100 flex items-center gap-2 text-slate-900 ${
                                    selectedValues.includes(option.value) ? "bg-blue-50" : ""
                                }`}
                                onClick={() => toggleOption(option.value)}>
                                <input
                                    type='checkbox'
                                    checked={selectedValues.includes(option.value)}
                                    onChange={() => {}}
                                    className='text-blue-600'
                                />
                                <span className='text-sm text-slate-900'>{option.label}</span>
                            </div>
                        ))}
                        {filteredOptions.length === 0 && (
                            <div className='px-3 py-2 text-sm text-slate-500 bg-white'>
                                Ничего не найдено
                            </div>
                        )}
                    </div>
                </div>
            )}

            {isOpen && (
                <div
                    className='fixed inset-0 z-0'
                    onClick={() => setIsOpen(false)}
                />
            )}
        </div>
    );
};