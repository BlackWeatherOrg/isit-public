"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { setAuthData, setIsAuth } from "../store/slice/authSlice";
import Cookies from "js-cookie";
export default function ProtectedRoute({ children }) {
	const { isAuth } = useAppSelector((state) => state.auth);
	const router = useRouter();
	const dispatch = useAppDispatch();
	const [isChecking, setIsChecking] = useState(true);

	useEffect(() => {
		const checkAuth = () => {
			const access = Cookies.get("user-session") || localStorage.getItem("token");
			const hasToken = access;

			if (hasToken && !isAuth) {
				console.log("Восстанавливаем авторизацию из localStorage");
				dispatch(setIsAuth(true));
				dispatch(
					setAuthData({
						access: access,
						refresh: "",
					})
				);
				setIsChecking(false);
				return;
			}

			if (!hasToken && !isAuth) {
				console.log("Нет токена, перенаправляем на auth");
				router.push("/auth");
				return;
			}

			setIsChecking(false);
		};

		checkAuth();
	}, [isAuth, router, dispatch]);

	if (isChecking) {
		return (
			<div className='flex justify-center items-center min-h-screen'>
				<div className='animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900'></div>
			</div>
		);
	}

	return <>{children}</>;
}
