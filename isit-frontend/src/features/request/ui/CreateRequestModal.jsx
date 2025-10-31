import { useState, useEffect } from "react";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { InputField } from "@/shared/ui/auth/InputField";
import { getMaterials } from "@/entities/material";
import { getCurrentUser } from "@/entities/users/api";
import { CreateMaterials } from "@/entities/request";
import { MultiMaterialSelect } from "./MultiMaterialSelect";

const CreateRequestModal = ({ isOpen, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        required_date: "",
        material_ids: {},
    });
    const [materials, setMaterials] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (isOpen) {
            fetchMaterials();
            fetchCurrentUser();
        }
    }, [isOpen]);

    const fetchMaterials = async () => {
        try {
            const materialsData = await getMaterials();
            setMaterials(materialsData || []);
        } catch (err) {
            console.error("Ошибка загрузки материалов:", err);
            setError("Не удалось загрузить список материалов");
        }
    };

    const fetchCurrentUser = async () => {
        try {
            const userData = await getCurrentUser();
            setCurrentUser(userData);
        } catch (err) {
            console.error("Ошибка загрузки пользователя:", err);
            setError("Не удалось загрузить данные пользователя");
        }
    };

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleMaterialChange = selectedMaterials => {
        const materialIds = {};
        selectedMaterials.forEach(material => {
            materialIds[material.id] = material.quantity || 1;
        });

        setFormData(prev => ({
            ...prev,
            material_ids: materialIds,
        }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        if (!currentUser) {
            setError("Данные пользователя не загружены");
            return;
        }

        setIsLoading(true);
        setError("");

        try {
            const requestData = {
                user_id: currentUser.id,
                title: formData.title,
                description: formData.description,
                material_ids: formData.material_ids,
                required_date: formData.required_date,
            };

            await CreateMaterials(requestData);
            onSuccess();
            setFormData({
                title: "",
                description: "",
                required_date: "",
                material_ids: {},
            });
        } catch (err) {
            console.error("Ошибка создания заявки:", err);
            setError(err.message || "Ошибка при создании заявки");
        } finally {
            setIsLoading(false);
        }
    };

    const materialOptions = materials.map(material => ({
        value: material.id,
        label: `${material.name} (${material.unit})`,
        ...material,
    }));

    if (!isOpen) return null;

    return (
        <div className='fixed inset-0 z-80 bg-black/50 transition-opacity ease-in-out flex items-center justify-center p-4'>
            <div className='bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
                <h2 className='text-2xl font-bold text-slate-900 mb-6'>Создать заявку</h2>

                {error && (
                    <div className='mb-4 p-3 rounded-lg bg-red-50 border border-red-200'>
                        <p className='text-sm text-red-600'>{error}</p>
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    className='space-y-6'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <InputField
                            label='Название заявки'
                            value={formData.title}
                            onChange={handleChange}
                            name='title'
                            placeholder='Введите название заявки'
                            required
                        />

                        <InputField
                            label='Срок исполнения'
                            type='datetime-local'
                            value={formData.required_date}
                            onChange={handleChange}
                            name='required_date'
                            required
                        />
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-slate-700 mb-2'>
                            Материалы *
                        </label>
                        <MultiMaterialSelect
                            options={materialOptions}
                            value={formData.material_ids}
                            onChange={handleMaterialChange}
                        />
                    </div>

                    <InputField
                        label='Описание заявки'
                        value={formData.description}
                        onChange={handleChange}
                        name='description'
                        multiline
                        rows={3}
                        placeholder='Подробное описание заявки...'
                        required
                    />

                    <div className='flex gap-3 justify-end pt-4 border-t border-slate-200'>
                        <MyButton
                            type='button'
                            variant='ghost'
                            onClick={onClose}
                            disabled={isLoading}
                            className='!w-auto min-w-[100px]'>
                            Отмена
                        </MyButton>
                        <MyButton
                            type='submit'
                            disabled={isLoading}
                            className='!w-auto min-w-[120px]'>
                            {isLoading ? "Создание..." : "Создать заявку"}
                        </MyButton>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateRequestModal;