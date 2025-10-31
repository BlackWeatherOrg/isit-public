import { useEffect } from "react";
import { InputField } from "@/shared/ui/auth/InputField";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { SelectField } from "@/shared/ui/auth/SelectField";
import AddIcon from "@mui/icons-material/Add";
import { useCreateMachine } from "../model/useCreateMachine";

export function CreateMachineModal({ isOpen, onClose, onSuccess }) {
	const {
		formData,
		isLoading,
		error,
		departments,
		isLoadingDepartments,
		statusOptions,
		handleInputChange,
		handleSubmit,
		resetForm,
		initialize,
	} = useCreateMachine(onSuccess);

	const handleClose = () => {
		resetForm();
		onClose();
	};

	useEffect(() => {
		if (isOpen) {
			initialize();
		}
	}, [isOpen]);

	if (!isOpen) return null;

	return (
		<div className='fixed inset-0 z-80 bg-black/50 transition-opacity ease-in-out flex items-center justify-center p-4'>
			<div className='bg-white rounded-2xl w-full max-w-md'>
				<div className='p-6'>
					<h2 className='text-xl font-bold text-slate-900 mb-4'>Добавить новое оборудование</h2>

					{error && (
						<div className='mb-4 p-3 rounded-xl bg-red-50 border border-red-200'>
							<p className='text-sm text-red-600'>{error}</p>
						</div>
					)}

					<form
						onSubmit={handleSubmit}
						className='space-y-4'>
						<InputField
							size='lg'
							label='Название станка'
							name='name'
							value={formData.name}
							onChange={(e) => handleInputChange("name", e.target.value)}
							placeholder='Введите название'
							req={true}
						/>

						<InputField
							size='lg'
							label='Модель'
							name='model'
							value={formData.model}
							onChange={(e) => handleInputChange("model", e.target.value)}
							placeholder='Введите модель'
						/>

						<InputField
							size='lg'
							label='Серийный номер'
							name='serial_number'
							value={formData.serial_number}
							onChange={(e) => handleInputChange("serial_number", e.target.value)}
							placeholder='Введите серийный номер'
						/>

						<SelectField
							size='lg'
							label='Статус *'
							name='status'
							value={formData.status}
							onChange={(e) => handleInputChange("status", e.target.value)}
							options={statusOptions}
							required
						/>
						{isLoadingDepartments && <div className='text-sm text-slate-500'>Загрузка отделов...</div>}

						<div className='flex gap-3 pt-4'>
							<MyButton
								type='submit'
								size='md'
								disabled={isLoading || isLoadingDepartments}
								className='flex-1'>
								<AddIcon fontSize='small' />
								{isLoading ? "Создание..." : "Создать"}
							</MyButton>
							<MyButton
								type='button'
								size='md'
								variant='ghost'
								onClick={handleClose}
								disabled={isLoading}
								className='flex-1'>
								Отмена
							</MyButton>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
}
