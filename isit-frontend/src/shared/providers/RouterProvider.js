"use client";
import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export const RouterProvider = ({ children }) => {
	const [isLoading, setIsLoading] = useState(false);
	const pathname = usePathname();
	const searchParams = useSearchParams();

	useEffect(() => {
		const handleStart = () => setIsLoading(true);
		const handleComplete = () => setIsLoading(false);

		handleStart();
		const timer = setTimeout(handleComplete, 300);

		return () => clearTimeout(timer);
	}, [pathname, searchParams]);

	return (
		<>
			{isLoading && (
				<div className='fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50'>
					<div className='animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900'></div>
				</div>
			)}
			{children}
		</>
	);
};
