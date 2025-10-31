import { useState, useEffect } from "react";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { InputField } from "@/shared/ui/auth/InputField";
import { SelectField } from "@/shared/ui/auth/SelectField";
import { Person, Inventory, Close, CheckCircle, Edit, Delete } from "@mui/icons-material";
import { patchMaterials } from "@/entities/request";

const RequestDetailsModal = ({
    isOpen,
    onClose,
    request,
    onDelete,
    onEdit,
    onConfirm,
    isAdmin,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (request) {
            setFormData({
                title: request.title || "",
                description: request.description || "",
                status: request.status || "",
            });
        }
    }, [request]);

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = async () => {
        if (!request?.id) return;

        setIsLoading(true);
        setError("");

        try {
            const patchData = {
                title: formData.title,
                description: formData.description,
                status: formData.status,
            };

            Object.keys(patchData).forEach(key => {
                if (patchData[key] === null || patchData[key] === "") {
                    delete patchData[key];
                }
            });

            await patchMaterials(request.id, patchData);
            setIsEditing(false);
            onEdit(request.id, formData);
        } catch (err) {
            console.error("Ошибка при обновлении заявки:", err);
            setError(err.message || "Ошибка при сохранении изменений");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancelEdit = () => {
        if (request) {
            setFormData({
                title: request.title || "",
                description: request.description || "",
                status: request.status || "",
            });
        }
        setIsEditing(false);
        setError("");
    };

    const statusOptions = [
        { value: "На подтверждении", label: "На подтверждении" },
        { value: "Отвергнуто", label: "Отвергнуто" },
        { value: "В процессе сборки", label: "В процессе сборки" },
        { value: "В пути", label: "В пути" },
        { value: "Отгружено", label: "Отгружено" },
        { value: "Доставлено", label: "Доставлено" },
    ];

    if (!isOpen || !request) return null;

    return (
        <div className='fixed inset-0 z-80 bg-black/50 transition-opacity ease-in-out flex items-center justify-center p-4'>
            <div className='bg-white rounded-xl p-6 w-full max-w-7xl max-h-[95vh] overflow-y-auto'>
                <div className='flex justify-between items-start mb-8'>
                    <div className='flex items-start gap-4'>
                        <div>
                            <h2 className='text-2xl font-bold text-slate-900'>
                                {isEditing ? "Редактирование заявки" : "Заявка"} #{request.id}
                            </h2>
                            <p className='text-sm text-slate-600 mt-1'>
                                Создана: {request.created_at} • Обновлена: {request.updated_at}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className='text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100 cursor-pointer'>
                        <Close className='w-6 h-6' />
                    </button>
                </div>

                {error && (
                    <div className='mb-4 p-3 rounded-lg bg-red-50 border border-red-200'>
                        <p className='text-sm text-red-600'>{error}</p>
                    </div>
                )}

                <div className='space-y-6'>
                    <div className='grid grid-cols-1 xl:grid-cols-2 gap-6'>
                        <div className='space-y-6'>
                            <div className='bg-slate-50 rounded-xl p-5 border border-slate-200'>
                                <h3 className='font-semibold text-slate-900 mb-4 text-lg flex items-center gap-2'>
                                    <CheckCircle className='text-slate-400' />
                                    Основная информация
                                </h3>
                                <div className='space-y-4'>
                                    <div>
                                        <label className='block text-sm font-medium text-slate-600 mb-2'>
                                            Название заявки
                                        </label>
                                        {isEditing ? (
                                            <InputField
                                                value={formData.title}
                                                onChange={handleChange}
                                                name='title'
                                                placeholder='Название заявки'
                                            />
                                        ) : (
                                            <div className='p-3 bg-white rounded-lg border border-slate-200 min-h-[42px] flex items-center'>
                                                <span className='font-semibold text-slate-900'>
                                                    {request.title}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <label className='block text-sm font-medium text-slate-600 mb-2'>
                                            Описание
                                        </label>
                                        {isEditing ? (
                                            <InputField
                                                value={formData.description}
                                                onChange={handleChange}
                                                name='description'
                                                multiline
                                                rows={3}
                                                placeholder='Описание заявки'
                                            />
                                        ) : (
                                            <div className='p-3 bg-white rounded-lg border border-slate-200 min-h-[80px] flex items-center'>
                                                <span className='text-slate-900'>
                                                    {request.description}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <label className='block text-sm font-medium text-slate-600 mb-2'>
                                            Статус
                                        </label>
                                        {isEditing ? (
                                            <SelectField
                                                value={formData.status}
                                                onChange={handleChange}
                                                name='status'
                                                options={statusOptions}
                                            />
                                        ) : (
                                            <div className='text-center py-2'>
                                                <div
                                                    className={`inline-flex px-4 py-2 rounded-full text-base font-semibold ${
                                                        request.status === "На подтверждении"
                                                            ? "bg-yellow-100 text-yellow-800 border border-yellow-300"
                                                            : request.status === "В работе"
                                                            ? "bg-blue-100 text-blue-800 border border-blue-300"
                                                            : request.status === "Черновик"
                                                            ? "bg-gray-100 text-gray-800 border border-gray-300"
                                                            : request.status === "Выполнена"
                                                            ? "bg-green-100 text-green-800 border border-green-300"
                                                            : "bg-red-100 text-red-800 border border-red-300"
                                                    }`}>
                                                    {request.status}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='space-y-6'>
                            <div className='bg-slate-50 rounded-xl p-5 border border-slate-200'>
                                <h3 className='font-semibold text-slate-900 mb-4 text-lg flex items-center gap-2'>
                                    <Person className='text-slate-400' />
                                    Пользователь (только чтение)
                                </h3>
                                <div className='space-y-2'>
                                    <div className='p-3 bg-white rounded-lg border border-slate-200'>
                                        <span className='font-semibold text-slate-900'>
                                            {`${request.user?.first_name} ${request.user?.last_name}`.trim() ||
                                                request.user?.email}
                                        </span>
                                    </div>
                                    ``
                                </div>
                            </div>

                            <div className='bg-slate-50 rounded-xl p-5 border border-slate-200'>
                                <h3 className='font-semibold text-slate-900 mb-4 text-lg flex items-center gap-2'>
                                    <Inventory className='text-slate-400' />
                                    Материалы (только чтение)
                                </h3>
                                <div className='space-y-2'>
                                    {request.materials?.map((material, index) => (
                                        <div
                                            key={material.id}
                                            className='p-3 bg-white rounded-lg border border-slate-200'>
                                            <div className='font-semibold text-slate-900'>
                                                {material.name}{" "}
                                                {material.unit ? `(${material.unit})` : ""}
                                            </div>
                                            <div className='text-sm text-slate-600'>
                                                Количество: {material.quantity || 0}
                                            </div>
                                        </div>
                                    ))}
                                    {(!request.materials || request.materials.length === 0) && (
                                        <div className='p-3 bg-white rounded-lg border border-slate-200 text-slate-500'>
                                            Материалы не указаны
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {request.status !== "Доставлено" && (
                        <div className='flex gap-3 justify-end pt-6 border-t border-slate-200'>
                            {isEditing ? (
                                <>
                                    <MyButton
                                        variant='ghost'
                                        onClick={handleCancelEdit}
                                        disabled={isLoading}
                                        className='!w-auto min-w-[100px]'>
                                        Отмена
                                    </MyButton>
                                    <MyButton
                                        onClick={handleSave}
                                        disabled={
                                            request.status === "Доставлено" || isAdmin === false
                                        }
                                        className='!w-auto min-w-[120px]'>
                                        {isLoading ? "Сохранение..." : "Сохранить"}
                                    </MyButton>
                                </>
                            ) : (
                                <>
                                    <MyButton
                                        variant='ghost'
                                        disabled={
                                            request.status === "Доставлено" || isAdmin === false
                                        }
                                        onClick={() => setIsEditing(true)}
                                        className='!w-auto min-w-[100px] flex items-center gap-2'>
                                        <Edit fontSize='small' />
                                        Редактировать
                                    </MyButton>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RequestDetailsModal;
