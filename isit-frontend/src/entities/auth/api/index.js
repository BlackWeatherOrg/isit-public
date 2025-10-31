import { API } from "@/shared/api/base";
import { store } from "@/shared/store";
import { logout, setAuthData, setEmail, setIsAdmin, setIsAuth, setUsername } from "@/shared/store/slice/authSlice";
import Cookies from "js-cookie";
export const registration = async (registrationData) => {
	try {
		const { data } = await API.post("auth/register", {
			email: registrationData.email,
			password: registrationData.password,
			first_name: registrationData.first_name,
			last_name: registrationData.last_name,
			middle_name: registrationData.middle_name,
			telephone: registrationData.telephone,
		});
		return data.message || "Регистрация прошла успешно";
	} catch (error) {
		const apiError = new Error(error.response?.data?.message || error.response?.data?.detail || "Ошибка регистрации");
		apiError.response = error.response;
		throw apiError;
	}
};

export const login = async (email, password) => {
	try {
		const { data } = await API.post("auth/login", { email, password });
		store.dispatch(setIsAuth(true));
		localStorage.setItem("token", data.token);
		store.dispatch(
			setAuthData({
				access: data.token,
				refresh: data.refresh_token || "",
			})
		);
		store.dispatch(setEmail(email));
		store.dispatch(setUsername(email.split("@")[0]));
		if (data.user.role && data.user.role.toLowerCase() === "admin") {
			store.dispatch(setIsAdmin(true));
		}

		return data;
	} catch (error) {
		const apiError = new Error(error.response?.data?.message || "Ошибка входа");
		apiError.response = error.response;
		throw apiError;
	}
};

export const logoutUser = () => {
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
};
