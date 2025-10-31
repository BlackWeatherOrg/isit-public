function initials(name) {
	if (!name) return "??";
	return name
		.split(" ")
		.filter(Boolean)
		.slice(0, 2)
		.map((s) => s[0]?.toUpperCase())
		.join("");
}

export function TeamMemberCard({ name, role, bio }) {
	return (
		<div className='rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5'>
			<div className='mb-4 flex items-center gap-4'>
				<div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-sm font-bold text-slate-700'>
					{initials(name)}
				</div>
				<div>
					<div className='text-sm font-semibold text-slate-900'>{name}</div>
					<div className='text-xs text-slate-500'>{role}</div>
				</div>
			</div>
			<p className='text-sm text-slate-600'>{bio}</p>
		</div>
	);
}
