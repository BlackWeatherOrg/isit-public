import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import PrecisionManufacturingOutlinedIcon from "@mui/icons-material/PrecisionManufacturingOutlined";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import ChecklistOutlinedIcon from "@mui/icons-material/ChecklistOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
export const NAV_SECTIONS = [
    {
        title: "Общее",
        items: [
            { href: "/", label: "Главная", icon: HomeOutlinedIcon },
            { href: "/dashboard", label: "Дашборд", icon: DashboardOutlinedIcon },
            {
                href: "/calendar",
                label: "Календарь",
                icon: CalendarMonthOutlinedIcon,
            },
            { href: "/chat", label: "Чат с ассистентом", icon: ChatOutlinedIcon },
        ],
    },
    {
        title: "Сотрудники",
        items: [
            { href: "/employee", label: "Сотрудники", icon: GroupsOutlinedIcon },
            { href: "/todo", label: "ToDo сотрудников", icon: ChecklistOutlinedIcon },
        ],
    },
    {
        title: "Оборудование",
        items: [
            { href: "/machines", label: "Станки", icon: PrecisionManufacturingOutlinedIcon },
            { href: "/request", label: "Заявки", icon: AssignmentOutlinedIcon },
            { href: "/material", label: "Материалы", icon: Inventory2OutlinedIcon },
        ],
    },
    {
        title: "Профиль",
        items: [
            { href: "/profile", label: "Профиль пользователя", icon: PersonOutlineIcon },
            { action: "logout", label: "Выход", icon: LogoutOutlinedIcon },
        ],
    },
];

export const MOBILE_TABS = [
    { href: "/", label: "Главная", icon: HomeOutlinedIcon },
    { href: "/dashboard", label: "Дашборд", icon: DashboardOutlinedIcon },
    { href: "/machines", label: "Станки", icon: PrecisionManufacturingOutlinedIcon },
    { href: "/todo", label: "todo", icon: ChecklistOutlinedIcon },
    { href: "/chat", label: "Чат", icon: ChatOutlinedIcon },
    { href: "/profile", label: "Профиль", icon: BadgeOutlinedIcon },
    { action: "logout", label: "Выход", icon: LogoutOutlinedIcon },
];
