import axios from "axios";
import Cookies from "js-cookie";
import { store } from "@/shared/store";
import { logout } from "@/shared/store/slice/authSlice";
export const API = axios.create({
	baseURL: "https://api.isit.blackweather.ru/api/v1/",
	withCredentials: true,
});

API.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem("token") || Cookies.get("user-session");
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

API.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response?.status === 401) {
			localStorage.clear();
			sessionStorage.clear();
			Cookies.remove("user-session");
			const deleteCookie = (name) => {
				const domain = ".isit.blackweather.ru";
				const paths = ["/", "/admin", "/dashboard"];
				paths.forEach((path) => {
					document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${path};`;
					document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${path}; domain=${domain};`;
				});
			};
			deleteCookie("user-session");
			deleteCookie("access_token");
			deleteCookie("refresh_token");
			deleteCookie("auth_token");
			store.dispatch(logout());
			setTimeout(() => {
				window.location.href = "/auth";
			}, 100);
		}
		return Promise.reject(error);
	}
);
