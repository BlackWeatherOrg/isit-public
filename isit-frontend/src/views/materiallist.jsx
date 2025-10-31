"use client";
import { Box, TextField, InputAdornment, IconButton } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Search as SearchIcon, Clear as ClearIcon, Add as AddIcon } from "@mui/icons-material";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { useState, useEffect } from "react";
import { localeText } from "@/features/employee/model/useEmployee";
import { getMaterials } from "@/entities/material";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { CreateMaterialModal } from "@/features/materials/ui/CreateMaterialModal";
import EditMaterialModal from "@/features/materials/ui/EditMaterialModal";
import { getCurrentUser } from "@/entities/users/api";
import { useSelector } from "react-redux";

export default function MaterialsPage() {
    const [searchText, setSearchText] = useState("");
    const [pageSize, setPageSize] = useState(10);
    const [materials, setMaterials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const fetchMaterials = async () => {
        try {
            setLoading(true);
            const materialsData = await getMaterials();
            const processedData = materialsData.map(material => ({
                ...material,
                created_at: material.created_at
                    ? new Date(material.created_at).toLocaleDateString("ru-RU")
                    : "",
                updated_at: material.updated_at
                    ? new Date(material.updated_at).toLocaleDateString("ru-RU")
                    : "",
            }));
            setMaterials(processedData);
        } catch (err) {
            setError(err.message);
            console.error("Ошибка загрузки материалов:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMaterials();
    }, []);

    const filteredRows = materials.filter(material =>
        Object.values(material).some(value =>
            value?.toString().toLowerCase().includes(searchText.toLowerCase())
        )
    );

    const clearSearch = () => setSearchText("");

    const handleCreateSuccess = () => {
        setIsCreateModalOpen(false);
        fetchMaterials();
    };
    const [selectedMaterial, setSelectedMaterial] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const handleOpenEdit = material => {
        setSelectedMaterial(material);
        setIsEditModalOpen(true);
    };

    const handleCloseEdit = () => {
        setIsEditModalOpen(false);
        setSelectedMaterial(null);
    };

    const handleEditSuccess = () => {
        setIsEditModalOpen(false);
        fetchMaterials();
    };
    const fetchUser = async () => {
        try {
            await getCurrentUser();
        } catch (err) {
            console.error("Error fetching user:", err);
        }
    };
    useEffect(() => {
        fetchUser();
    }, []);

    const handleDeleteMaterial = materialId => {
        console.log("Delete material:", materialId);
        // TODO: Добавить логику удаления
        handleCloseEdit();
    };
    const isAdmin = useSelector(state => state.auth.isAdmin);

    const dataGridStyles = {
        height: "calc(100vh - 300px)",
        width: "100%",
        "& .MuiDataGrid-root": {
            backgroundColor: "white",
            borderRadius: 2,
            border: "none",
            boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
        },
        "& .MuiDataGrid-cell": {
            borderBottom: "1px solid #e2e8f0",
        },
        "& .MuiDataGrid-cell:focus": {
            outline: "none",
        },
        "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#f8fafc",
            borderBottom: "2px solid #e2e8f0",
        },
        "& .MuiDataGrid-footerContainer": {
            borderTop: "1px solid #e2e8f0",
        },
    };

    const searchFieldStyles = {
        "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            "&:hover fieldset": {
                borderColor: "#cbd5e1",
            },
            "&.Mui-focused fieldset": {
                borderColor: "#3b82f6",
                borderWidth: 1,
            },
        },
    };

    const columns = [
        {
            field: "name",
            headerName: "Название",
            width: 200,
            flex: 1,
        },
        {
            field: "unit",
            headerName: "Единица измерения",
            width: 150,
        },
        {
            field: "current_quantity",
            headerName: "Текущее количество",
            width: 150,
            type: "number",
        },
        {
            field: "min_quantity",
            headerName: "Мин. количество",
            width: 150,
            type: "number",
        },
        {
            field: "max_quantity",
            headerName: "Макс. количество",
            width: 150,
            type: "number",
        },
        {
            field: "created_at",
            headerName: "Дата создания",
            width: 180,
        },
        {
            field: "updated_at",
            headerName: "Дата обновления",
            width: 180,
        },
    ];

    if (loading) {
        return (
            <ProtectedRoute>
                <div className='min-h-[calc(100vh-64px)] bg-slate-50/30 flex items-center justify-center'>
                    <div className='text-lg'>Загрузка материалов...</div>
                </div>
            </ProtectedRoute>
        );
    }

    if (error) {
        return (
            <ProtectedRoute>
                <div className='min-h-[calc(100vh-64px)] bg-slate-50/30 flex items-center justify-center'>
                    <div className='text-lg text-red-600'>Ошибка: {error}</div>
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute>
            <div className='min-h-[calc(100vh-64px)] bg-slate-50/30'>
                <div className='mx-auto max-w-7xl p-6'>
                    <div className='mb-6'>
                        <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
                            Материалы
                        </h1>
                        <p className='mt-1 text-sm text-slate-600'>
                            Управление материалами и запасами
                        </p>
                    </div>

                    {error && (
                        <div className='mb-6 p-4 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>Ошибка загрузки данных: {error}</p>
                            <button
                                onClick={fetchMaterials}
                                className='mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm'>
                                Попробовать снова
                            </button>
                        </div>
                    )}

                    <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                        <div className='flex-1 max-w-md'>
                            <TextField
                                fullWidth
                                size='small'
                                placeholder='Поиск по всем полям...'
                                value={searchText}
                                onChange={e => setSearchText(e.target.value)}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <SearchIcon className='text-slate-400' />
                                        </InputAdornment>
                                    ),
                                    endAdornment: searchText && (
                                        <InputAdornment position='end'>
                                            <IconButton
                                                size='small'
                                                onClick={clearSearch}
                                                className='text-slate-400 hover:text-slate-600'>
                                                <ClearIcon />
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                className='bg-white'
                                sx={searchFieldStyles}
                            />
                        </div>

                        <div className='flex items-center gap-4'>
                            <div className='text-sm text-slate-600'>
                                Найдено: {filteredRows.length} материалов
                            </div>
                            {isAdmin && (
                                <MyButton
                                    size='md'
                                    onClick={() => setIsCreateModalOpen(true)}
                                    className='!w-auto'>
                                    <AddIcon fontSize='small' />
                                    Добавить
                                </MyButton>
                            )}
                        </div>
                    </div>

                    <Box sx={dataGridStyles}>
                        <DataGrid
                            rows={filteredRows}
                            columns={columns}
                            pageSize={pageSize}
                            onPageSizeChange={newPageSize => setPageSize(newPageSize)}
                            rowsPerPageOptions={[5, 10, 25, 50]}
                            pagination
                            disableSelectionOnClick
                            disableRowSelectionOnClick
                            rowSelection={false}
                            disableColumnMenu={false}
                            autoHeight={false}
                            localeText={localeText}
                            loading={loading}
                            onRowClick={params => handleOpenEdit(params.row)}
                            sx={{
                                ...dataGridStyles,
                                "& .MuiDataGrid-row": {
                                    cursor: "pointer",
                                    "&:hover": {
                                        backgroundColor: "#f8fafc",
                                    },
                                },
                            }}
                        />
                    </Box>

                    <CreateMaterialModal
                        isOpen={isCreateModalOpen}
                        onClose={() => setIsCreateModalOpen(false)}
                        onSuccess={handleCreateSuccess}
                    />
                    <EditMaterialModal
                        isOpen={isEditModalOpen}
                        onClose={handleCloseEdit}
                        material={selectedMaterial}
                        onDelete={handleDeleteMaterial}
                        onEdit={handleEditSuccess}
                    />
                </div>
            </div>
        </ProtectedRoute>
    );
}
