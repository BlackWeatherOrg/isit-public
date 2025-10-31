import { sizeMap } from "../../lib/consts/sizeMap";

export function InputField({
	label,
	icon: StartIcon,
	size = "md",
	className = "",
	multiline,
	rows,
	req = false, 
	...rest
}) {
	const s = sizeMap[size] || sizeMap.md;

	const isEmptyAndRequired = req && rest.value === "";

	if (multiline) {
		return (
			<label className={`block ${className}`}>
				{label && (
					<div
						className={`mb-1.5 text-xs font-medium tracking-wide ${
							isEmptyAndRequired ? "text-red-600" : "text-slate-600"
						}`}>
						{label}
						{req && <span className='text-red-500 ml-1'>*</span>}
					</div>
				)}
				<div className='relative'>
					{StartIcon && (
						<StartIcon
							className={`pointer-events-none absolute ${s.icon} top-3 -translate-y-1/2 ${
								isEmptyAndRequired ? "text-red-400" : "text-slate-400"
							}`}
						/>
					)}
					<textarea
						{...rest}
						rows={rows || 3}
						className={`w-full rounded-2xl ${s.text} border bg-white px-4 py-3 
                            text-slate-900 caret-slate-900 placeholder:text-slate-400 
                            outline-none transition focus:ring-2
                            ${
															isEmptyAndRequired
																? "border-red-300 focus:border-red-500 focus:ring-red-100"
																: "border-slate-200 focus:border-slate-400 focus:ring-slate-100"
														}
                            ${StartIcon ? "pl-10" : ""}`}
					/>
				</div>
			</label>
		);
	}

	return (
		<label className={`block ${className}`}>
			{label && (
				<div
					className={`mb-1.5 text-xs font-medium tracking-wide ${
						isEmptyAndRequired ? "text-red-600" : "text-slate-600"
					}`}>
					{label}
					{req && <span className='text-red-500 ml-1'>*</span>}
				</div>
			)}
			<div className='relative'>
				{StartIcon && (
					<StartIcon
						className={`pointer-events-none absolute ${s.icon} top-1/2 -translate-y-1/2 ${
							isEmptyAndRequired ? "text-red-400" : "text-slate-400"
						}`}
					/>
				)}
				<input
					{...rest}
					className={`w-full ${s.radius} ${s.h} ${s.text} border bg-white ${s.padX} 
                        text-slate-900 caret-slate-900 placeholder:text-slate-400 
                        outline-none transition focus:ring-2
                        ${
													isEmptyAndRequired
														? "border-red-300 focus:border-red-500 focus:ring-red-100"
														: "border-slate-200 focus:border-slate-400 focus:ring-slate-100"
												}
                        ${StartIcon ? "pl-10" : ""}`}
				/>
			</div>
		</label>
	);
}
