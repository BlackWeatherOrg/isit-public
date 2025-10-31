import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	isAuth: false,
	isAdmin: false,
	authData: {
		refresh: "",
		access: "",
	},
	name: {
		first_name: "",
		last_name: "",
	},
	expirationMessage: "",
	expirationWarnOpen: false,
	email: "",
	username: "",
};

export const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setIsAuth: (state, action) => {
			state.isAuth = action.payload;
		},
		setIsAdmin: (state, action) => {
			state.isAdmin = action.payload;
		},
		setAuthData: (state, action) => {
			state.authData = action.payload;
		},
		setName: (state, action) => {
			state.name = action.payload;
		},
		setExpirationMessage: (state, action) => {
			state.expirationMessage = action.payload;
		},
		setExpirationWarnOpen: (state, action) => {
			state.expirationWarnOpen = action.payload;
		},
		setEmail: (state, action) => {
			state.email = action.payload;
		},
		setUsername: (state, action) => {
			state.username = action.payload;
		},
		logout: (state) => {
			state.isAdmin = false;
			state.isAuth = false;
			state.authData = { refresh: "", access: "" };
			state.name = { first_name: "", last_name: "" };
			state.email = "";
			state.username = "";
		},
	},
});

export const {
	setIsAuth,
	setIsAdmin,
	setAuthData,
	setName,
	setExpirationMessage,
	setExpirationWarnOpen,
	setEmail,
	setUsername,
	logout,
} = authSlice.actions;

export default authSlice.reducer;
