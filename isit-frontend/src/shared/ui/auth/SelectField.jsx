import { sizeMap } from "../../lib/consts/sizeMap";
import { useState, useRef, useEffect } from "react";

export function SelectField({
	label,
	icon: Icon,
	size = "md",
	value,
	defaultValue,
	onChange,
	className = "",
	options = [],
	maxHeight = "200px",
	disabled = false,
	...rest
}) {
	const s = sizeMap[size] || sizeMap.md;
	const [isOpen, setIsOpen] = useState(false);
	const [selectedOption, setSelectedOption] = useState(null);
	const selectRef = useRef(null);

	useEffect(() => {
		const option = options.find((opt) => opt.value === value) || options.find((opt) => opt.value === defaultValue);
		setSelectedOption(option);
	}, [value, defaultValue, options]);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (selectRef.current && !selectRef.current.contains(event.target)) {
				setIsOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleSelect = (option) => {
		if (onChange) {
			const event = {
				target: {
					name: rest.name,
					value: option.value,
				},
			};
			onChange(event);
		}
		setSelectedOption(option);
		setIsOpen(false);
	};

	const toggleDropdown = () => {
		if (!disabled) {
			setIsOpen(!isOpen);
		}
	};

	const displayText = selectedOption ? selectedOption.label : "Выберите...";
	const displayTextColor = selectedOption ? "text-slate-900" : "text-slate-400";

	return (
		<div
			ref={selectRef}
			className={`block ${className}`}>
			{label && <div className='mb-1.5 text-xs font-medium tracking-wide text-slate-600 cursor-pointer'>{label}</div>}

			<div className='relative'>
				<div
					onClick={toggleDropdown}
					className={`w-full ${s.radius} ${s.h} ${s.text} appearance-none border border-slate-200 bg-white ${s.padX} 
						text-slate-900 caret-slate-900 placeholder:text-slate-400 
						outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100 cursor-pointer
						flex items-center justify-between
						${Icon ? "pl-10" : ""}
						${disabled ? "bg-gray-100 cursor-not-allowed opacity-50" : "hover:border-slate-300"}
						${isOpen ? "border-slate-400 ring-2 ring-slate-100" : ""}`}>
					<div className='flex items-center'>
						{Icon && <Icon className={`${s.icon} mr-2 text-slate-400`} />}
						<span className={`truncate ${displayTextColor}`}>{displayText}</span>
					</div>

					<svg
						width='16'
						height='16'
						viewBox='0 0 16 16'
						fill='none'
						className={`transform transition-transform ${isOpen ? "rotate-180" : ""} text-slate-400`}>
						<path
							d='M4 6L8 10L12 6'
							stroke='currentColor'
							strokeWidth='1.5'
							strokeLinecap='round'
							strokeLinejoin='round'
						/>
					</svg>
				</div>

				{isOpen && (
					<div
						className='absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden'
						style={{ maxHeight, overflowY: "auto" }}>
						<div className='py-1'>
							{options.map((option) => (
								<div
									key={option.value}
									onClick={() => handleSelect(option)}
									className={`px-4 py-2 cursor-pointer transition-colors text-slate-900
										${option.value === value ? "bg-slate-100 text-slate-900 font-medium" : "hover:bg-slate-50"}
										${option.disabled ? "opacity-50 cursor-not-allowed" : ""}
									`}>
									{option.label}
								</div>
							))}

							{options.length === 0 && (
								<div className='px-4 py-2 text-slate-500 text-center italic'>Нет доступных опций</div>
							)}
						</div>
					</div>
				)}
			</div>

			<select
				{...rest}
				value={value}
				onChange={onChange}
				className='hidden'
				disabled={disabled}>
				<option value=''>Выберите...</option>
				{options.map((option) => (
					<option
						key={option.value}
						value={option.value}
						disabled={option.disabled}>
						{option.label}
					</option>
				))}
			</select>

			<style>{`
				div[style*="max-height"]::-webkit-scrollbar {
					width: 6px;
				}

				div[style*="max-height"]::-webkit-scrollbar-track {
					background: #f1f5f9;
					border-radius: 3px;
				}

				div[style*="max-height"]::-webkit-scrollbar-thumb {
					background: #cbd5e1;
					border-radius: 3px;
				}

				div[style*="max-height"]::-webkit-scrollbar-thumb:hover {
					background: #94a3b8;
				}
			`}</style>
		</div>
	);
}
