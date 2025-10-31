"use client";
import { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, TextField, InputAdornment, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import AddIcon from "@mui/icons-material/Add";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/shared/providers/ProtectedRoute";
import { localeText } from "@/features/employee/model/useEmployee";
import { MyButton } from "@/shared/ui/auth/MyButton";
import RequestDetailsModal from "@/features/request/ui/RequestDetailsModal";
import CreateRequestModal from "@/features/request/ui/CreateRequestModal";
import { getRequest } from "@/entities/request";
import { useAppSelector } from "@/shared/hooks/redux";
import { getCurrentUser } from "@/entities/users/api";

const searchFieldStyles = {
    "& .MuiOutlinedInput-root": {
        "&:hover fieldset": {
            borderColor: "#cbd5e1",
        },
        "&.Mui-focused fieldset": {
            borderColor: "#3b82f6",
            borderWidth: "1px",
        },
    },
};

const dataGridStyles = {
    height: "calc(100vh - 300px)",
    width: "100%",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
    "& .MuiDataGrid-columnHeaders": {
        backgroundColor: "#f8fafc",
        borderBottom: "1px solid #e2e8f0",
    },
    "& .MuiDataGrid-cell": {
        borderBottom: "1px solid #f1f5f9",
    },
};
const getMaterialsWithUnits = materials => {
    if (!materials || !Array.isArray(materials)) return "";
    return materials
        .map(material => {
            const name = material?.name || "";
            const unit = material?.unit || "";
            return unit ? `${name} (${unit})` : name;
        })
        .filter(Boolean)
        .join(", ");
};

const useRequests = () => {
    const [searchText, setSearchText] = useState("");
    const [pageSize, setPageSize] = useState(10);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [requests, setRequests] = useState([]);
    const isAdmin = useAppSelector(state => state.auth.isAdmin);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        setIsLoading(true);
        try {
            const response = await getRequest();
            const processedData = response.map(request => ({
                ...request,
                created_at: request.created_at
                    ? new Date(request.created_at).toLocaleDateString("ru-RU")
                    : "",
                updated_at: request.updated_at
                    ? new Date(request.updated_at).toLocaleDateString("ru-RU")
                    : "",
                required_date: request.required_date
                    ? new Date(request.required_date).toLocaleDateString("ru-RU")
                    : "",
                user_name: request.user.username,
                materials_info: request.materials ? getMaterialsWithUnits(request.materials) : "",
            }));
            setRequests(processedData || []);
            setIsLoading(false);
        } catch (err) {
            console.error("Ошибка при загрузке заявок:", err);
            setError(err.message || "Ошибка при загрузке заявок");
            setIsLoading(false);
        }
    };

    const filteredRows = requests.filter(row =>
        Object.values(row).some(
            value => value && value.toString().toLowerCase().includes(searchText.toLowerCase())
        )
    );

    const clearSearch = () => setSearchText("");

    return {
        isAdmin,
        searchText,
        setSearchText,
        pageSize,
        setPageSize,
        isLoading,
        error,
        filteredRows,
        clearSearch,
        fetchRequests,
        searchFieldStyles,
        dataGridStyles,
    };
};

const columnsRequests = () => [
    {
        field: "title",
        headerName: "Название заявки",
        width: 150,
        flex: 1,
    },
    {
        field: "created_at",
        headerName: "Дата создания",
        width: 130,
        flex: 1,
    },
    {
        field: "updated_at",
        headerName: "Дата обновления",
        width: 140,
        flex: 1,
    },
    {
        field: "required_date",
        headerName: "Требуемая дата",
        width: 130,
        flex: 1,
    },
    {
        field: "status",
        headerName: "Статус заявки",
        width: 150,
        flex: 1,
    },
    {
        field: "user_name",
        headerName: "ФИО пользователя",
        width: 180,
        flex: 1,
    },
    {
        field: "materials_info",
        headerName: "Материалы",
        width: 250,
        flex: 1,
    },
];

export default function RequestsPage() {
    const router = useRouter();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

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
        fetchRequests,
        searchFieldStyles,
        dataGridStyles,
    } = useRequests();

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

    const handleOpenDetails = request => {
        setSelectedRequest(request);
        setIsDetailsModalOpen(true);
    };

    const handleCloseDetails = () => {
        setIsDetailsModalOpen(false);
        setSelectedRequest(null);
    };

    const handleCreateSuccess = () => {
        setIsCreateModalOpen(false);
        fetchRequests();
    };

    const handleDeleteRequest = requestId => {
        console.log("Delete request:", requestId);
        handleCloseDetails();
    };

    const handleEditRequest = (requestId, formData) => {
        console.log("Edit request:", requestId, formData);
        fetchRequests();
        handleCloseDetails();
    };

    const handleConfirmRequest = requestId => {
        console.log("Confirm request:", requestId);
        handleCloseDetails();
    };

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
                        <h1 className='text-2xl font-bold tracking-tight text-slate-900'>Заявки</h1>
                        <p className='mt-1 text-sm text-slate-600'>
                            Управление производственными заявками
                        </p>
                    </div>

                    {error && (
                        <div className='mb-6 p-4 rounded-xl bg-red-50 border border-red-200'>
                            <p className='text-sm text-red-600'>Ошибка загрузки данных: {error}</p>
                            <button
                                onClick={fetchRequests}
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
                                Найдено: {filteredRows.length} заявок
                            </div>
                            <MyButton
                                size='md'
                                onClick={() => setIsCreateModalOpen(true)}
                                className='!w-auto'>
                                <AddIcon fontSize='small' />
                                Создать заявку
                            </MyButton>
                        </div>
                    </div>

                    <Box sx={dataGridStyles}>
                        <DataGrid
                            key={filteredRows.length}
                            rows={filteredRows}
                            columns={columnsRequests(router, isAdmin, handleOpenDetails)}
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
                            getRowId={row => row.id}
                            onRowClick={params => handleOpenDetails(params.row)}
                            sx={{
                                "& .MuiDataGrid-row": {
                                    cursor: "pointer",
                                    "&:hover": {
                                        backgroundColor: "#f8fafc",
                                    },
                                },
                            }}
                        />
                    </Box>

                    <CreateRequestModal
                        isOpen={isCreateModalOpen}
                        onClose={() => setIsCreateModalOpen(false)}
                        onSuccess={handleCreateSuccess}
                    />

                    <RequestDetailsModal
                        isOpen={isDetailsModalOpen}
                        onClose={handleCloseDetails}
                        request={selectedRequest}
                        onDelete={handleDeleteRequest}
                        onEdit={handleEditRequest}
                        onConfirm={handleConfirmRequest}
                        isAdmin={isAdmin}
                    />
                </div>
            </div>
        </ProtectedRoute>
    );
}
