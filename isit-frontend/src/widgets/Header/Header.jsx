"use client";
import React from "react";
import Link from "next/link";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";


export function Header() {
	const [open, setOpen] = React.useState(false);

	return (
		<header className='sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur'>
			<div className='mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8'>
				<Link
					href='/'
					className='group inline-flex items-center gap-2'>
					<span className='inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white'>
						<PrecisionManufacturingIcon fontSize='small' />
					</span>
					<span className='text-sm font-bold tracking-tight text-slate-900 group-hover:opacity-90'>BlackWeather</span>
				</Link>

				<button
					type='button'
					className='inline-flex items-center justify-center rounded-xl p-2 text-slate-700 hover:bg-slate-100 md:hidden'
					onClick={() => setOpen((v) => !v)}
					aria-label='Toggle menu'>
					{open ? <CloseIcon /> : <MenuIcon />}
				</button>
			</div>
		</header>
	);
}
