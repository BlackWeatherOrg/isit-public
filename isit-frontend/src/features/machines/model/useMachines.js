import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getMachines } from "@/entities/machines/index";

export const useMachines = () => {
	const isAdmin = useSelector((state) => state.auth.isAdmin);
	const [searchText, setSearchText] = useState("");
	const [pageSize, setPageSize] = useState(5);
	const [machines, setMachines] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	const fetchMachines = async () => {
		try {
			setIsLoading(true);
			setError(null);
			const machinesData = await getMachines();
			setMachines(machinesData);
		} catch (error) {
			console.error("Ошибка при получении оборудования:", error);
			setError(error.message);
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		fetchMachines();
	}, []);

	const clearSearch = () => {
		setSearchText("");
	};

	const filteredRows = searchText
		? machines.filter((row) =>
				Object.keys(row).some((field) => String(row[field]).toLowerCase().includes(searchText.toLowerCase()))
		  )
		: machines;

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

	return {
		isAdmin,
		searchText,
		setSearchText,
		pageSize,
		setPageSize,
		machines,
		isLoading,
		error,
		filteredRows,
		clearSearch,
		fetchMachines,
		searchFieldStyles,
		dataGridStyles,
	};
};
