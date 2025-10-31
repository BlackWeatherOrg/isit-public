import React from "react";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { TaskCard } from "./TaskCard";

export const Column = React.memo(
	({ columnId, column, tasks, onEdit, onDelete, isUpdating, getPriorityColor, getPriorityText }) => {
		return (
			<div className='flex flex-col'>
				<div className={`${column.color} rounded-2xl p-4 mb-4`}>
					<h2 className='text-lg font-semibold text-slate-900'>{column.title}</h2>
					<p className='text-sm text-slate-600'>{tasks.length} задач</p>
				</div>

				<Droppable droppableId={columnId}>
					{(provided, snapshot) => (
						<div
							ref={provided.innerRef}
							{...provided.droppableProps}
							className={`flex-1 min-h-[400px] rounded-2xl p-4 transition-colors ${
								snapshot.isDraggingOver ? "bg-slate-50 ring-2 ring-slate-200" : "bg-white"
							} shadow-sm ring-1 ring-black/5`}>
							{tasks.map((task, index) => (
								<Draggable
									key={task.id}
									draggableId={task.id}
									index={index}>
									{(provided, snapshot) => (
										<div
											ref={provided.innerRef}
											{...provided.draggableProps}
											{...provided.dragHandleProps}
											className={`transition-shadow ${
												snapshot.isDragging ? "shadow-lg bg-white border border-slate-300" : ""
											}`}>
											<TaskCard
												task={task}
												columnId={columnId}
												onEdit={onEdit}
												onDelete={onDelete}
												isUpdating={isUpdating}
												getPriorityColor={getPriorityColor}
												getPriorityText={getPriorityText}
											/>
										</div>
									)}
								</Draggable>
							))}
							{provided.placeholder}
						</div>
					)}
				</Droppable>
			</div>
		);
	}
);

Column.displayName = "Column";
