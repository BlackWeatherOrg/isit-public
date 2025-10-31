"use client";

import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { FormCard } from "@/shared/ui/profile/FormCard";
import { InputField } from "@/shared/ui/auth/InputField";
import { PasswordField } from "@/shared/ui/auth/PasswordField";
import { SelectField } from "@/shared/ui/auth/SelectField";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { useProfile } from "@/features/profile";
import { logoutUser } from "@/entities/auth/api";

export default function ProfilePage() {
	const router = useRouter();
	const isAdmin = useSelector((state) => state.auth.isAdmin);

	const {
		isLoading,
		error,
		isUpdating,
		formData,
		passwordData,
		isLoadingOptions,
		updateUser,
		changePassword,
		handleInputChange,
		handlePasswordChange,
		getDepartmentOptions,
		getPositionOptions,
	} = useProfile();

	const handleSaveProfile = async (e) => {
		e.preventDefault();
		await updateUser(formData);
	};

	const handleUpdatePassword = async (e) => {
		e.preventDefault();
		await changePassword(passwordData);
	};

	const handleLogout = async () => {
		logoutUser();
		await new Promise((resolve) => setTimeout(resolve, 100));
		router.push("/auth");
	};

	if (isLoading) {
		return (
			<ProtectedRoute>
				<div className='min-h-[calc(100vh-64px)] flex items-center justify-center'>
					<div className='animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900'></div>
				</div>
			</ProtectedRoute>
		);
	}

	const departmentOptions = getDepartmentOptions();
	const positionOptions = getPositionOptions();

	return (
		<ProtectedRoute>
			<div className='min-h-[calc(100vh-64px)]'>
				<div className='mx-auto w-full max-w-5xl space-y-6'>
					<div className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
						<div>
							<h1 className='text-2xl font-bold tracking-tight text-slate-900'>Профиль пользователя</h1>
							<p className='mt-1 text-sm text-slate-600'>Управляйте персональными данными и доступом.</p>
							{!isAdmin && (
								<p className='mt-1 text-xs text-slate-500'>
									Отдел и должность могут быть изменены только администратором
								</p>
							)}
						</div>
					</div>

					{error && (
						<div className='p-4 rounded-xl bg-red-50 border border-red-200'>
							<p className='text-sm text-red-600'>{error}</p>
						</div>
					)}

					<FormCard
						title='Личная информация'
						subtitle='Редактируйте ваши персональные данные'>
						<form onSubmit={handleSaveProfile}>
							<div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
								<InputField
									size='lg'
									label='Фамилия'
									name='lastName'
									placeholder='Иванов'
									value={formData.lastName}
									onChange={handleInputChange}
									icon={PersonOutlineIcon}
								/>

								<InputField
									size='lg'
									label='Имя'
									name='firstName'
									placeholder='Иван'
									value={formData.firstName}
									onChange={handleInputChange}
									icon={PersonOutlineIcon}
								/>

								<InputField
									size='lg'
									label='Отчество'
									name='middleName'
									placeholder='Иванович'
									value={formData.middleName}
									onChange={handleInputChange}
									icon={PersonOutlineIcon}
									className='sm:col-span-2'
								/>

								<InputField
									size='lg'
									label='Телефон'
									name='phone'
									type='tel'
									placeholder='+7 (999) 123-45-67'
									value={formData.phone}
									onChange={handleInputChange}
									icon={PhoneIphoneOutlinedIcon}
									className='sm:col-span-2'
								/>

								<InputField
									size='lg'
									label='Email'
									name='email'
									type='email'
									placeholder='name@company.com'
									value={formData.email}
									onChange={handleInputChange}
									icon={EmailOutlinedIcon}
									className='sm:col-span-2'
									disabled
								/>
							</div>
							<div className='mt-5 flex justify-end'>
								<MyButton
									type='submit'
									size='md'
									disabled={isUpdating}
									className='w-full sm:w-auto'>
									{isUpdating ? "Сохранение..." : "Сохранить изменения"}
								</MyButton>
							</div>
						</form>
					</FormCard>

					<FormCard
						title='Смена пароля'
						subtitle='Введите текущий пароль, новый пароль и подтвердите его.'>
						<form onSubmit={handleUpdatePassword}>
							<div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
								<PasswordField
									size='lg'
									label='Текущий пароль'
									name='oldPassword'
									placeholder='Введите текущий пароль'
									value={passwordData.oldPassword}
									onChange={handlePasswordChange}
									className='sm:col-span-2'
								/>
								<PasswordField
									size='lg'
									label='Новый пароль'
									name='newPassword'
									placeholder='Придумайте новый пароль'
									value={passwordData.newPassword}
									onChange={handlePasswordChange}
								/>
								<PasswordField
									size='lg'
									label='Подтверждение пароля'
									name='confirmPassword'
									placeholder='Повторите новый пароль'
									value={passwordData.confirmPassword}
									onChange={handlePasswordChange}
								/>
							</div>
							<div className='mt-5 flex justify-end'>
								<MyButton
									type='submit'
									size='md'
									disabled={isUpdating}
									className='w-full sm:w-auto'>
									<LockOutlinedIcon fontSize='small' />
									{isUpdating ? "Обновление..." : "Обновить пароль"}
								</MyButton>
							</div>
						</form>
					</FormCard>

					<FormCard
						title='Организационная принадлежность'
						subtitle={
							isAdmin
								? "Эти данные могут быть изменены администратором."
								: "Эти данные назначаются администратором и не могут быть изменены вами."
						}>
						<div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
							<div className='sm:col-span-2'>
								<SelectField
									size='lg'
									label='Отдел'
									name='department'
									value={formData.department}
									onChange={handleInputChange}
									icon={BusinessCenterOutlinedIcon}
									options={departmentOptions}
									disabled={isLoadingOptions || !isAdmin}
									className='sm:col-span-2'
								/>
								{isLoadingOptions && <div className='text-sm text-gray-500 mt-1'>Загрузка отделов...</div>}
								{!isAdmin && (
									<div className='text-sm text-slate-500 mt-1'>Для изменения отдела обратитесь к администратору</div>
								)}
							</div>

							<div className='sm:col-span-2'>
								<SelectField
									size='lg'
									label='Должность'
									name='position'
									value={formData.position}
									onChange={handleInputChange}
									icon={BusinessCenterOutlinedIcon}
									options={positionOptions}
									disabled={isLoadingOptions || !isAdmin}
									className='sm:col-span-2'
								/>
								{isLoadingOptions && <div className='text-sm text-gray-500 mt-1'>Загрузка должностей...</div>}
								{!isAdmin && (
									<div className='text-sm text-slate-500 mt-1'>Для изменения должности обратитесь к администратору</div>
								)}
							</div>
						</div>
					</FormCard>

					<FormCard title='Выход из системы'>
						<p className='mb-4 text-sm text-slate-600'>
							Нажмите, чтобы завершить сессию и вернуться на страницу входа.
						</p>
						<MyButton
							type='button'
							size='md'
							variant='ghost'
							onClick={handleLogout}
							className='w-full sm:w-auto'>
							<LogoutOutlinedIcon fontSize='small' />
							Выйти из системы
						</MyButton>
					</FormCard>
				</div>
			</div>
		</ProtectedRoute>
	);
}
