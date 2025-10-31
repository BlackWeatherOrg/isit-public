export function SectionHeader({ eyebrow, title, subtitle, align = "center", className = "" }) {
	const alignClasses = {
		left: "text-left",
		center: "text-center",
	};
	return (
		<div className={`mb-8 ${alignClasses[align]} ${className}`}>
			{eyebrow && (
				<div className='mb-3 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm ring-1 ring-black/5'>
					<span className='h-1.5 w-1.5 rounded-full bg-emerald-500' />
					{eyebrow}
				</div>
			)}
			{title && <h2 className='text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl'>{title}</h2>}
			{subtitle && <p className='mt-3 text-sm text-slate-600 sm:text-base'>{subtitle}</p>}
		</div>
	);
}
