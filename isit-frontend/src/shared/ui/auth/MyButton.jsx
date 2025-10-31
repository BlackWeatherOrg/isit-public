export function MyButton({ children, type = "button", size = "md", variant = "primary", className = "", ...rest }) {
	const sizes = {
		sm: "h-10 px-4 text-sm rounded-xl",
		md: "h-11 px-5 text-sm rounded-2xl",
		lg: "h-12 px-6 text-base rounded-2xl",
	};
	const variants = {
		primary: "bg-slate-900 text-white hover:bg-slate-800",
		ghost: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
	};

	return (
		<button
			type={type}
			className={`inline-flex w-full items-center justify-center gap-2 ${sizes[size]} font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 cursor-pointer ${variants[variant]} ${className}`}
			{...rest}>
			{children}
		</button>
	);
}
