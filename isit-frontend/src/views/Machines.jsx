"use client";
import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, TextField, InputAdornment, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import AddIcon from "@mui/icons-material/Add";
import { useRouter } from "next/navigation";
import { columnsMachines } from "@/shared/lib/consts/machine/mockMachine";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { localeText } from "@/features/employee/model/useEmployee";
import { MyButton } from "@/shared/ui/auth/MyButton";
import { useMachines } from "@/features/machines/model/useMachines";
import { CreateMachineModal } from "@/features/machines/ui/CreateMachineModal";
import { getCurrentUser } from "@/entities/users/api";
export default function MachinesPage() {
    const router = useRouter();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const {
        isAdmin,
        searchText,
        setSearchText,
        pageSize,
        setPageSize,
        isLoading,
        error,
        filteredRows,
        clearSearch,
        fetchMachines,
        searchFieldStyles,
        dataGridStyles,
    } = useMachines();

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

    if (isLoading) {
        return (
            <ProtectedRoute>
                <div className='min-h-[calc(100vh-64px)] bg-slate-50/30 flex items-center justify-center'>
                    <div className='animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900'></div>
                </div>
            </ProtectedRoute>
        );
    }

    const handleCreateSuccess = () => {
        setIsCreateModalOpen(false);
        fetchMachines();
    };

    return (
        <ProtectedRoute>
            <div className='min-h-[calc(100vh-64px)] bg-slate-50/30'>
                <div className='mx-auto max-w-7xl p-6'>
                    <div className='mb-6'>
                        <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
                            Оборудование
                        </h1>
                        <p className='mt-1 text-sm text-slate-600'>
                            Управление производственным оборудованием
                        </p>
                    </div>

                    {error && (
                        <div className='mb-6 p-4 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>Ошибка загрузки данных: {error}</p>
                            <button
                                onClick={fetchMachines}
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
                                Найдено: {filteredRows.length} станков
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
                            columns={columnsMachines(router)}
                            pageSize={pageSize}
                            onPageSizeChange={newPageSize => setPageSize(newPageSize)}
                            rowsPerPageOptions={[5, 10, 25, 50]}
                            disableRowSelectionOnClick
                            rowSelection={false}
                            pagination
                            disableSelectionOnClick
                            disableColumnMenu={false}
                            autoHeight={false}
                            loading={isLoading}
                            localeText={localeText}
                        />
                    </Box>

                    <CreateMachineModal
                        isOpen={isCreateModalOpen}
                        onClose={() => setIsCreateModalOpen(false)}
                        onSuccess={handleCreateSuccess}
                    />
                </div>
            </div>
        </ProtectedRoute>
    );
}
