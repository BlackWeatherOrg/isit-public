import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box } from "@mui/material";
import { localeText } from "@/features/employee/model/useEmployee";

export function ShiftsTable({ data, isAdmin, onEdit }) {
    const [rows, setRows] = useState(() =>
        data.map(shift => ({
            id: shift.id,
            start_time: shift.start_time
                ? (() => {
                      const date = new Date(shift.start_time);
                      return isNaN(date.getTime()) ? "—" : date.toLocaleDateString("ru-RU");
                  })()
                : "—",
            name: shift.name || "—",
            shift_type: shift.shift_type || "—",
            machines: shift.machines || [],
            production_plan: shift.production_plan || "—",
            target_quantity: shift.target_quantity,
            description: shift.description || "—",
        }))
    );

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
            editable: isAdmin,
        },
        {
            field: "shift_type",
            headerName: "Тип смены",
            width: 120,
            editable: isAdmin,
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
            editable: isAdmin,
        },
        {
            field: "target_quantity",
            headerName: "Целевое количество",
            width: 140,
            editable: isAdmin,
            type: "number",
        },
        {
            field: "description",
            headerName: "Описание",
            width: 400,
            editable: isAdmin,
        },
    ];

    const processRowUpdate = (newRow, oldRow) => {
        console.log("Row updated:", { newRow, oldRow });
        const updatedRows = rows.map(row => (row.id === newRow.id ? newRow : row));
        setRows(updatedRows);
        const changes = {};
        Object.keys(newRow).forEach(key => {
            if (newRow[key] !== oldRow[key]) {
                changes[key] = newRow[key];
            }
        });
        if (onEdit && Object.keys(changes).length > 0) {
            onEdit({
                shiftId: newRow.id,
                changes: changes,
            });
        }

        return newRow;
    };

    const handleProcessRowUpdateError = error => {
        console.error("Error updating row:", error);
    };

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
                rows={rows}
                columns={columns}
                pageSize={5}
                rowsPerPageOptions={[5, 10, 25]}
                editMode='row'
                processRowUpdate={processRowUpdate}
                onProcessRowUpdateError={handleProcessRowUpdateError}
                disableSelectionOnClick
                disableRowSelectionOnClick
                rowSelection={false}
                localeText={localeText}
            />
        </Box>
    );
}
