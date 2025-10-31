import { localeText } from "@/features/employee/model/useEmployee";
import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useState } from "react";

export function MachineUsageTable({ data, isAdmin }) {
    const [editRowsModel, setEditRowsModel] = useState({});
    const formattedData = data.map((shift, index) => ({
        id: shift.id || `shift-${index}`,
        start_time: shift.start_time ? new Date(shift.start_time).toLocaleDateString("ru-RU") : "—",
        name: shift.name || "—",
        shift_type: shift.shift_type || "—",
        production_plan: shift.production_plan || "—",
        executors: shift.executors
            ? shift.executors
                  .map(
                      executor =>
                          `${executor.last_name || ""} ${executor.first_name || ""}`.trim() ||
                          executor.email
                  )
                  .join(", ")
            : "—",
        description: shift.description || "—",
        target_quantity: shift.target_quantity || "—",
    }));

    const columns = [
        {
            field: "start_time",
            headerName: "Дата",
            width: 120,
            editable: false,
        },
        {
            field: "name",
            headerName: "Название смены",
            width: 200,
            editable: false,
        },
        {
            field: "shift_type",
            headerName: "Тип смены",
            width: 120,
            editable: false,
            renderCell: params => (
                <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        params.value === "Утренняя"
                            ? "bg-blue-100 text-blue-800"
                            : params.value === "Вечерняя"
                            ? "bg-orange-100 text-orange-800"
                            : params.value === "НОЧНАЯ"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-gray-100 text-gray-800"
                    }`}>
                    {params.value}
                </span>
            ),
        },
        {
            field: "production_plan",
            headerName: "План производства",
            width: 200,
            editable: false,
        },
        {
            field: "executors",
            headerName: "Исполнители",
            width: 200,
            editable: false,
            renderCell: params => (
                <div
                    title={params.value}
                    className='truncate'>
                    {params.value}
                </div>
            ),
        },
        {
            field: "description",
            headerName: "Описание",
            width: 300,
            editable: false,
        },
        {
            field: "target_quantity",
            headerName: "Целевое количество",
            width: 140,
            editable: false,
            type: "number",
        },
    ];

    return (
        <Box
            sx={{
                height: 400,
                width: "100%",
                "& .MuiDataGrid-root": {
                    border: "none",
                    borderRadius: "16px",
                    backgroundColor: "white",
                    boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
                    "& .MuiDataGrid-cell": {
                        borderBottom: "1px solid rgb(226 232 240 / 0.7)",
                    },
                    "& .MuiDataGrid-columnHeaders": {
                        backgroundColor: "#f8fafc",
                        borderBottom: "1px solid rgb(226 232 240 / 0.7)",
                        "& .MuiDataGrid-columnHeaderTitle": {
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            color: "#475569",
                        },
                    },
                    "& .MuiDataGrid-row:hover": {
                        backgroundColor: "#f1f5f9",
                    },
                    "& .MuiDataGrid-footerContainer": {
                        borderTop: "1px solid rgb(226 232 240 / 0.7)",
                    },
                    "& .MuiTablePagination-root": {
                        fontSize: "0.875rem",
                    },
                },
            }}>
            <DataGrid
                rows={formattedData}
                columns={columns}
                pageSize={5}
                rowsPerPageOptions={[5, 10, 25]}
                editMode='row'
                editRowsModel={editRowsModel}
                disableSelectionOnClick
                disableRowSelectionOnClick
                rowSelection={false}
                localeText={localeText}
            />
        </Box>
    );
}
