"use client";
import { Box, TextField, InputAdornment, IconButton } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { localeText, useEmployee } from "@/features/employee/model/useEmployee";
import { getCurrentUser } from "@/entities/users/api";
import { useEffect } from "react";

export default function EmployeesPage() {
    const {
        searchText,
        pageSize,
        filteredRows,
        isLoading,
        error,
        setSearchText,
        setPageSize,
        clearSearch,
        columns,
        dataGridStyles,
        searchFieldStyles,
        employeeCount,
    } = useEmployee();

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

    return (
        <ProtectedRoute>
            <div className='min-h-[calc(100vh-64px)] bg-slate-50/30'>
                <div className='mx-auto max-w-7xl p-6'>
                    <div className='mb-6'>
                        <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
                            Сотрудники
                        </h1>
                        <p className='mt-1 text-sm text-slate-600'>
                            Управление сотрудниками компании
                        </p>
                    </div>

                    {error && (
                        <div className='mb-6 p-4 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>Ошибка загрузки данных: {error}</p>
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

                        <div className='text-sm text-slate-600'>
                            Найдено: {employeeCount} сотрудников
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
                            loading={isLoading}
                            localeText={localeText}
                        />
                    </Box>
                </div>
            </div>
        </ProtectedRoute>
    );
}
