import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useState } from "react";
import { sizeMap } from "../../lib/consts/sizeMap";

export function PasswordField({ label, size = "md", className = "", ...rest }) {
	const [show, setShow] = useState(false);
	const s = sizeMap[size] || sizeMap.md;

	return (
		<label className={`block ${className}`}>
			{label && <div className='mb-1.5 text-xs font-medium tracking-wide text-slate-600'>{label}</div>}
			<div className='relative'>
				<LockOutlinedIcon
					className={`pointer-events-none absolute ${s.icon} top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer`}
				/>
				<input
					{...rest}
					type={show ? "text" : "password"}
					className={`w-full ${s.radius} ${s.h} ${s.text} border border-slate-200 bg-white 
            pl-11 pr-12 text-slate-900 caret-slate-900 placeholder:text-slate-400 
            outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100`}
				/>
				<button
					type='button'
					onClick={() => setShow((v) => !v)}
					aria-label={show ? "Скрыть пароль" : "Показать пароль"}
					className='absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer'>
					{show ? <VisibilityOffIcon fontSize='small' /> : <VisibilityIcon fontSize='small' />}
				</button>
			</div>
		</label>
	);
}
