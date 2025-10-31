"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MOBILE_TABS } from "@/shared/lib/consts/nav";
import { logoutUser } from "@/entities/auth/api";

export function MobileTabBar() {
	const pathname = usePathname();
	const router = useRouter();

	const handleLogout = async () => {
		logoutUser();
		await new Promise((resolve) => setTimeout(resolve, 100));
		router.push("/auth");
	};

	const handleTabClick = (tab) => {
		if (tab.action === "logout") {
			handleLogout();
		}
	};

	return (
		<div className='fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden'>
			<div className='mx-auto grid max-w-6xl grid-cols-4 px-4 py-2'>
				{MOBILE_TABS.map((tab) => {
					const active = tab.href
						? tab.href === "/"
							? pathname === "/"
							: pathname === tab.href || pathname.startsWith(tab.href + "/")
						: false;
					const Icon = tab.icon;

					if (tab.action) {
						return (
							<button
								key={tab.label}
								onClick={() => handleTabClick(tab)}
								className={`flex flex-col items-center justify-center rounded-xl py-1 text-xs ${
									active ? "text-slate-900" : "text-slate-500"
								} cursor-pointer`}>
								<Icon fontSize='small' />
								<span className='mt-1'>{tab.label}</span>
							</button>
						);
					}

					return (
						<Link
							key={tab.href}
							href={tab.href}
							className={`flex flex-col items-center justify-center rounded-xl py-1 text-xs ${
								active ? "text-slate-900" : "text-slate-500"
							}`}>
							<Icon fontSize='small' />
							<span className='mt-1'>{tab.label}</span>
						</Link>
					);
				})}
			</div>
		</div>
	);
}
