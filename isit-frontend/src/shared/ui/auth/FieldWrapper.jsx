export function FieldWrapper({ label, icon: Icon, children }) {
	return (
		<label className='block'>
			{label && (
				<div className='mb-2 flex items-center gap-2 text-sm text-slate-600'>
					{Icon && (
						<Icon
							className='text-slate-400'
							fontSize='small'
						/>
					)}
					<span>{label}</span>
				</div>
			)}
			{children}
		</label>
	);
}
