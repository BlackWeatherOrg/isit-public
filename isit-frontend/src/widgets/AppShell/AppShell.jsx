"use client";
import { Sidebar } from "../Sidebar/Sidebar";
import { Header } from "../Header/Header";
import { Footer } from "../Footer/Footer";
import { useSelector } from "react-redux";

export function AppShell({ children }) {
	const isAuth = useSelector(state => state.auth.isAuth);

	return (
		<div className='flex min-h-screen bg-gradient-to-b from-slate-50 to-white'>
			{isAuth && (
				<div className='hidden md:block'>
					<Sidebar />
				</div>
			)}

			<div className='flex flex-1 flex-col min-w-0'>
				{isAuth && (
					<div className='hidden md:block'>
						<Header />
					</div>
				)}
				<main
					className={`
					flex-1 
					px-3 pb-4 pt-3 
					sm:px-4 sm:pb-6 sm:pt-4 
					md:px-6 md:pb-8 md:pt-4 
					lg:px-8 lg:pb-20 lg:pt-4
					${!isAuth ? "md:mt-0" : ""}
					w-full overflow-x-hidden
				`}>
					{children}
				</main>
				{isAuth && (
					<div className='hidden md:block'>
						<Footer />
					</div>
				)}
			</div>
		</div>
	);
}
