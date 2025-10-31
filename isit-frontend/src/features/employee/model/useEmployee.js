"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUsers } from "@/entities/users/api";

export const localeText = {
    noRowsLabel: "Нет данных",
    noResultsOverlayLabel: "Результаты не найдены.",

    footerRowSelected: count => `${count.toLocaleString()} строк выбрано`,
    MuiTablePagination: {
        labelRowsPerPage: "Строк на странице:",
        labelDisplayedRows: ({ from, to, count }) =>
            `${from}-${to} из ${count !== -1 ? count : `более ${to}`}`,
    },

    columnHeaderSortIconLabel: "Сортировка",
    columnMenuLabel: "Меню",
    columnMenuShowColumns: "Показать колонки",
    columnMenuManageColumns: "Управление колонками",
    columnMenuFilter: "Фильтр",
    columnMenuHideColumn: "Спрятать колонку",
    columnMenuUnsort: "Отменить сортировку",
    columnMenuSortAsc: "Сортировка по возрастанию",
    columnMenuSortDesc: "Сортировка по убыванию",

    filterPanelAddFilter: "Добавить фильтр",
    filterPanelRemoveAll: "Удалить все",
    filterPanelDeleteIconLabel: "Удалить",
    filterPanelLogicOperator: "Логический оператор",
    filterPanelOperator: "Оператор",
    filterPanelOperatorAnd: "И",
    filterPanelOperatorOr: "Или",
    filterPanelColumns: "Колонки",
    filterPanelInputLabel: "Значение",
    filterPanelInputPlaceholder: "Значение фильтра",

    filterOperatorContains: "содержит",
    filterOperatorEquals: "равно",
    filterOperatorStartsWith: "начинается с",
    filterOperatorEndsWith: "заканчивается на",
    filterOperatorIs: "равно",
    filterOperatorNot: "не равно",
    filterOperatorAfter: "после",
    filterOperatorOnOrAfter: "в или после",
    filterOperatorBefore: "до",
    filterOperatorOnOrBefore: "в или до",
    filterOperatorIsEmpty: "пусто",
    filterOperatorIsNotEmpty: "не пусто",
    filterOperatorIsAnyOf: "любой из",

    columnsPanelTextFieldLabel: "Найти колонку",
    columnsPanelTextFieldPlaceholder: "Заголовок колонки",
    columnsPanelDragIconLabel: "Переупорядочить колонку",
    columnsPanelShowAllButton: "Показать все",
    columnsPanelHideAllButton: "Спрятать все",

    filterPanelSubmit: "Применить",
    filterPanelCancel: "Отмена",

    toolbarColumns: "Колонки",
    toolbarFilters: "Фильтры",
    toolbarDensity: "Плотность",
    toolbarDensityCompact: "Компактная",
    toolbarDensityStandard: "Стандартная",
    toolbarDensityComfortable: "Комфортная",

    toolbarExport: "Экспорт",
    toolbarExportPrint: "Печать",
    toolbarExportCSV: "Скачать CSV",
};
const ROLE_MAP = {
    User: "Пользователь",
    Admin: "Администратор",
    Employee: "Сотрудник",
    Boss: "Руководитель",
};
const formatDate = dateString => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
};

const formatPhoneNumber = phone => {
    if (!phone) return "-";
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 11 && (cleaned.startsWith("7") || cleaned.startsWith("8"))) {
        return `+7 (${cleaned.substring(1, 4)}) ${cleaned.substring(4, 7)}-${cleaned.substring(
            7,
            9
        )}-${cleaned.substring(9)}`;
    }
    if (cleaned.length === 10) {
        return `+7 (${cleaned.substring(0, 3)})-${cleaned.substring(3, 6)}-${cleaned.substring(
            6,
            8
        )}-${cleaned.substring(8)}`;
    }
    return phone;
};
const getFullName = user => {
    const parts = [user.last_name, user.first_name, user.middle_name].filter(Boolean);
    return parts.length > 0 ? parts.join(" ") : user.username || "-";
};

export const useEmployee = () => {
    const [searchText, setSearchText] = useState("");
    const [pageSize, setPageSize] = useState(5);
    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const router = useRouter();

    const transformedEmployees = employees.map(user => ({
        id: user.id,
        fullName: getFullName(user),
        email: user.email || "-",
        telephone: formatPhoneNumber(user.telephone) || "-",
        department: user.department || "-",
        role: ROLE_MAP[user.role] || user.role || "-",
        created_at: formatDate(user.created_at),
        updated_at: formatDate(user.updated_at),
        rawData: user,
    }));

    const filteredRows = searchText
        ? transformedEmployees.filter(row =>
              Object.keys(row).some(
                  field =>
                      field !== "rawData" &&
                      String(row[field]).toLowerCase().includes(searchText.toLowerCase())
              )
          )
        : transformedEmployees;

    const fetchEmployees = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const users = await getUsers();
            setEmployees(users);
        } catch (error) {
            console.error("Ошибка при получении сотрудников:", error);
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const clearSearch = () => {
        setSearchText("");
    };

    const navigateToEmployee = employeeId => {
        router.push(`/employee/${employeeId}`);
    };

    const columns = [
        {
            field: "fullName",
            headerName: "ФИО",
            width: 250,
            renderCell: params => (
                <div
                    className='cursor-pointer hover:text-blue-600 hover:underline'
                    onClick={() => navigateToEmployee(params.row.id)}>
                    {params.value}
                </div>
            ),
        },
        { field: "email", headerName: "Email", width: 200 },
        { field: "telephone", headerName: "Телефон", width: 200 },
        { field: "department", headerName: "Отдел", width: 200 },
        { field: "role", headerName: "Роль", width: 120 },
        { field: "created_at", headerName: "Дата создания", width: 130 },
        { field: "updated_at", headerName: "Дата обновления", width: 130 },
    ];

    const dataGridStyles = {
        height: "calc(100vh - 300px)",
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
            "& .MuiDataGrid-menuIcon": {
                color: "#64748b",
            },
            "& .MuiDataGrid-sortIcon": {
                color: "#64748b",
            },
        },
    };

    const searchFieldStyles = {
        "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
            "&:hover fieldset": {
                borderColor: "#0f172a",
            },
            "&.Mui-focused fieldset": {
                borderColor: "#0f172a",
                borderWidth: "2px",
            },
        },
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    return {
        searchText,
        pageSize,
        employees: transformedEmployees,
        filteredRows,
        isLoading,
        error,
        setSearchText,
        setPageSize,
        clearSearch,
        navigateToEmployee,
        fetchEmployees,
        columns,
        dataGridStyles,
        searchFieldStyles,
        employeeCount: filteredRows.length,
    };
};
