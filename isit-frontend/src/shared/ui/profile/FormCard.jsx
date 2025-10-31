export function FormCard({ title, subtitle, children, className = "" }) {
	return (
		<section className={`rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 ${className}`}>
			{(title || subtitle) && (
				<header className='mb-5'>
					{title && <h3 className='text-base font-semibold text-slate-900'>{title}</h3>}
					{subtitle && <p className='mt-1 text-sm text-slate-600'>{subtitle}</p>}
				</header>
			)}
			{children}
		</section>
	);
}
