import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getCurrentUser, patchUser } from "@/entities/users/api/index";
import { getDepart, getPos, ChangePass } from "@/entities/profile/api/index";

export const useProfile = () => {
	const isAdmin = useSelector((state) => state.auth.isAdmin);

	const [user, setUser] = useState(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const [isUpdating, setIsUpdating] = useState(false);

	const [departments, setDepartments] = useState([]);
	const [positions, setPositions] = useState([]);
	const [isLoadingOptions, setIsLoadingOptions] = useState(false);

	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		middleName: "",
		phone: "",
		email: "",
		department: "",
		position: "",
	});

	const [passwordData, setPasswordData] = useState({
		oldPassword: "",
		newPassword: "",
		confirmPassword: "",
	});

	const fetchUser = async () => {
		try {
			setIsLoading(true);
			setError(null);
			const userData = await getCurrentUser();
			setUser(userData);

			setFormData({
				firstName: userData.first_name || "",
				lastName: userData.last_name || "",
				middleName: userData.middle_name || "",
				phone: userData.telephone || "",
				email: userData.email || "",
				department: userData.department || "",
				position: userData.position || "",
			});
		} catch (err) {
			setError(err.message);
			console.error("Error fetching user:", err);
		} finally {
			setIsLoading(false);
		}
	};

	const loadOptions = async () => {
		try {
			setIsLoadingOptions(true);
			const [departData, posData] = await Promise.all([getDepart(), getPos()]);
			const departmentsWithIds = departData.map((name, index) => ({
				id: name,
				name: name,
			}));

			const positionsWithIds = posData.map((name, index) => ({
				id: name,
				name: name,
			}));

			setDepartments(departmentsWithIds);
			setPositions(positionsWithIds);
		} catch (err) {
			console.error("Ошибка загрузки опций:", err);
		} finally {
			setIsLoadingOptions(false);
		}
	};

	const updateUser = async (userData) => {
		try {
			setIsUpdating(true);
			setError(null);

			if (!user?.id) {
				throw new Error("ID пользователя не найден");
			}

			const apiData = {
				email: userData.email,
				first_name: userData.firstName || "",
				last_name: userData.lastName || "",
				middle_name: userData.middleName || "",
				telephone: userData.phone,
			};

			if (isAdmin) {
				if (userData.department && userData.department.trim() !== "") {
					apiData.department = userData.department;
				}
				if (userData.position && userData.position.trim() !== "") {
					apiData.position = userData.position;
				}
			}

			const updatedUser = await patchUser(user.id, apiData);
			setUser(updatedUser);

			setFormData((prev) => ({
				...prev,
				department: updatedUser.department || "",
				position: updatedUser.position || "",
			}));

			return updatedUser;
		} catch (err) {
			setError(err.message);
			throw err;
		} finally {
			setIsUpdating(false);
		}
	};

	const changePassword = async (passwordData) => {
		try {
			setIsUpdating(true);
			setError(null);

			await ChangePass({
				old_password: passwordData.oldPassword,
				new_password: passwordData.newPassword,
			});

			setPasswordData({
				oldPassword: "",
				newPassword: "",
				confirmPassword: "",
			});

			return true;
		} catch (err) {
			setError(err.message);
			throw err;
		} finally {
			setIsUpdating(false);
		}
	};

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handlePasswordChange = (e) => {
		const { name, value } = e.target;
		setPasswordData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const getDepartmentOptions = () => [
		{ value: "", label: "—" },
		...departments.map((dept) => ({
			value: dept.id,
			label: dept.name,
		})),
	];

	const getPositionOptions = () => [
		{ value: "", label: "—" },
		...positions.map((pos) => ({
			value: pos.id,
			label: pos.name,
		})),
	];

	useEffect(() => {
		fetchUser();
		loadOptions();
	}, []);

	return {
		user,
		isLoading,
		error,
		isUpdating,
		formData,
		passwordData,
		departments,
		positions,
		isLoadingOptions,
		isAdmin,

		fetchUser,
		updateUser,
		changePassword,
		loadOptions,
		handleInputChange,
		handlePasswordChange,
		getDepartmentOptions,
		getPositionOptions,

		setFormData,
		setPasswordData,
		setError,
	};
};
