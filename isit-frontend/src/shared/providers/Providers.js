"use client";
import { Provider } from "react-redux";
import { store } from "@/shared/store";
import { useEffect, useState } from "react";
import { setAuthData, setEmail, setIsAuth, setUsername } from "../store/slice/authSlice";
import Cookies from "js-cookie";
export function Providers({ children }) {
	const [isReady, setIsReady] = useState(false);

	useEffect(() => {
		const initializeAuth = async () => {
			try {
				if (typeof window !== "undefined") {
					const accessToken = Cookies.get("user-session") || localStorage.getItem("token");

					if (accessToken) {
						store.dispatch(setIsAuth(true));
						store.dispatch(
							setAuthData({
								access: accessToken,
								refresh: "",
							})
						);

						const savedEmail = localStorage.getItem("user_email");
						if (savedEmail) {
							store.dispatch(setEmail(savedEmail));
							store.dispatch(setUsername(savedEmail.split("@")[0]));
						}
					}
				}
			} catch (error) {
				console.error("Error initializing auth state:", error);
				localStorage.removeItem("toekn");
				localStorage.removeItem("refresh_token");
			} finally {
				setIsReady(true);
			}
		};

		initializeAuth();
	}, []);

	if (!isReady) {
		return (
			<div className='flex justify-center items-center min-h-screen'>
				<div className='animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900'></div>
			</div>
		);
	}

	return <Provider store={store}>{children}</Provider>;
}
