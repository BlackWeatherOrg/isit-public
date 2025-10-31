"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import MenuIcon from "@mui/icons-material/Menu";
import { NAV_SECTIONS } from "@/shared/lib/consts/nav";
import { logoutUser } from "@/entities/auth/api";

export function Sidebar() {
	const pathname = usePathname();
	const router = useRouter();
	const [collapsed, setCollapsed] = useState(false);

	const handleLogout = async () => {
		logoutUser();
		await new Promise((resolve) => setTimeout(resolve, 100));
		router.push("/auth");
	};

	const handleItemClick = (item) => {
		if (item.action === "logout") {
			handleLogout();
		}
	};

	return (
		<aside
			className={`sticky top-0 hidden h-screen overflow-visible border-r border-slate-200/70 bg-white/90 backdrop-blur md:block transition-all duration-300 ease-in-out ${
				collapsed ? "w-20" : "w-64"
			}`}
			aria-expanded={!collapsed}>
			<div
				className={`relative flex h-16 items-center transition-all duration-300 ${
					collapsed ? "justify-center px-2" : "justify-between px-3"
				}`}>
				<Link
					href='/'
					className={`group inline-flex items-center transition-all duration-300 ${collapsed ? "gap-0" : "gap-2"}`}>
					<span className='inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white transition-all duration-300 cursor-pointer'>
						<PrecisionManufacturingIcon fontSize='small' />
					</span>
					{!collapsed && (
						<span className='text-sm font-bold tracking-tight text-slate-900 group-hover:opacity-90 transition-opacity duration-200'>
							BlackWeather
						</span>
					)}
				</Link>

				{collapsed ? (
					<button
						type='button'
						aria-label='Expand sidebar'
						onClick={() => setCollapsed(false)}
						className='absolute -right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black p-1.5 shadow ring-1 ring-slate-200 hover:shadow-md transition-all duration-300 hover:scale-110 cursor-pointer'>
						<MenuOpenIcon
							fontSize='small'
							className='text-white'
						/>
					</button>
				) : (
					<button
						type='button'
						aria-label='Collapse sidebar'
						onClick={() => setCollapsed(true)}
						className='rounded-xl p-2 text-slate-600 hover:bg-slate-100 transition-all duration-300 hover:scale-105 cursor-pointer'>
						<MenuIcon />
					</button>
				)}
			</div>

			<nav className='space-y-6 px-2 pb-6 transition-all duration-300'>
				{NAV_SECTIONS.map((section) => (
					<div
						key={section.title}
						className='transition-all duration-300'>
						{!collapsed && (
							<div className='px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500 transition-all duration-300 opacity-0 animate-fadeIn'>
								{section.title}
							</div>
						)}
						<ul className='space-y-1 transition-all duration-300'>
							{section.items.map((item) => {
								const active = item.href
									? item.href === "/"
										? pathname === "/"
										: pathname === item.href || pathname.startsWith(item.href + "/")
									: false;
								const Icon = item.icon;

								if (item.action) {
									return (
										<li
											key={item.label}
											className='transition-all duration-300'>
											<button
												onClick={() => handleItemClick(item)}
												title={collapsed ? item.label : undefined}
												className={`group flex h-11 w-full items-center rounded-xl text-sm transition-all duration-300 ${
													collapsed ? "justify-center px-1" : "gap-3 px-2"
												} text-slate-700 hover:bg-slate-100 hover:text-slate-900 cursor-pointer`}>
												<span
													className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 bg-slate-100 text-slate-700 group-hover:bg-slate-200`}>
													<Icon
														fontSize='small'
														className='align-middle transition-transform duration-300 group-hover:scale-110'
													/>
												</span>
												{!collapsed && (
													<span className='truncate leading-none transition-all duration-300 opacity-0 animate-fadeIn'>
														{item.label}
													</span>
												)}
											</button>
										</li>
									);
								}

								return (
									<li
										key={item.href}
										className='transition-all duration-300'>
										<Link
											href={item.href}
											title={collapsed ? item.label : undefined}
											className={`group flex h-11 items-center rounded-xl text-sm transition-all duration-300 ${
												collapsed ? "justify-center px-1" : "gap-3 px-2"
											} ${
												active ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
											}`}>
											<span
												className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
													active ? "bg-white/10" : "bg-slate-100 text-slate-700 group-hover:bg-slate-200"
												}`}>
												<Icon
													fontSize='small'
													className='align-middle transition-transform duration-300 group-hover:scale-110'
												/>
											</span>
											{!collapsed && (
												<span className='truncate leading-none transition-all duration-300 opacity-0 animate-fadeIn'>
													{item.label}
												</span>
											)}
										</Link>
									</li>
								);
							})}
						</ul>
					</div>
				))}
			</nav>
		</aside>
	);
}
