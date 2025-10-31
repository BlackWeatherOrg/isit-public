export function FeatureCard({ icon: Icon, title, desc }) {
	return (
		<div className='rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition hover:shadow-md'>
			<div className='mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700'>
				{Icon && <Icon fontSize='small' />}
			</div>
			<h3 className='text-base font-semibold text-slate-900'>{title}</h3>
			<p className='mt-2 text-sm text-slate-600'>{desc}</p>
		</div>
	);
}
