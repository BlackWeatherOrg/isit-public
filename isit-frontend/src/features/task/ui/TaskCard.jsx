import React from "react";
import { IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { useAppSelector } from "@/shared/hooks/redux";

export const TaskCard = React.memo(
    ({ task, columnId, onEdit, onDelete, isUpdating, getPriorityColor, getPriorityText }) => {
        const isAdmin = useAppSelector(state => state.auth.isAdmin);
        return (
            <div className='mb-3 rounded-lg border border-slate-200 p-4 bg-white shadow-sm hover:shadow-md transition-shadow'>
                <div className='flex items-start justify-between mb-3'>
                    <h3 className='font-medium text-slate-900 text-sm leading-tight flex-1 mr-2'>
                        {task.title}
                    </h3>
                    <div className='flex gap-1 flex-shrink-0'>
                        <IconButton
                            size='small'
                            onClick={() => onEdit(task, columnId)}
                            className='text-slate-400 hover:text-slate-600'
                            disabled={isUpdating}>
                            <EditIcon fontSize='small' />
                        </IconButton>
                        {isAdmin && (
                            <IconButton
                                size='small'
                                onClick={() => onDelete(task.id, columnId)}
                                className='text-slate-400 hover:text-red-600'
                                disabled={isUpdating}>
                                <DeleteIcon fontSize='small' />
                            </IconButton>
                        )}
                    </div>
                </div>

                {task.description && (
                    <p className='text-xs text-slate-600 mb-3 leading-relaxed'>
                        {task.description}
                    </p>
                )}

                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                                task.priority
                            )}`}>
                            {getPriorityText(task.priority)}
                        </span>
                    </div>

                    {task.deadline && (
                        <div className='flex items-center gap-1 text-xs text-slate-500'>
                            <CalendarTodayIcon fontSize='small' />
                            {new Date(task.deadline).toLocaleDateString("ru-RU")}
                        </div>
                    )}
                </div>

                {task.assignee && (
                    <div className='mt-2 text-xs text-slate-500'>
                        Исполнитель:{" "}
                        {`${task.assignee.first_name} ${task.assignee.last_name}`.trim() ||
                            task.assignee.email}
                    </div>
                )}
            </div>
        );
    }
);

TaskCard.displayName = "TaskCard";
