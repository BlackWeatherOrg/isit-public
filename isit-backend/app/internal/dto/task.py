from typing import Optional
import uuid
from datetime import datetime
from pydantic import BaseModel

from internal.core.types.departments import DepartmentsEnum
from internal.core.types.tasks import TaskEnum, ColumnTypeEnum
from internal.dto.user import UserOut


class TaskOut(BaseModel):
    id: uuid.UUID
    title: str
    description: Optional[str] = None
    department: DepartmentsEnum
    column: ColumnTypeEnum
    order: int
    assignee: Optional[UserOut] = None
    deadline: Optional[datetime] = None
    priority: Optional[TaskEnum] = None
    closed: bool
    created_at: datetime
    updated_at: datetime


class CreateTaskDTO(BaseModel):
    title: str
    description: Optional[str] = None
    department: DepartmentsEnum
    column: Optional[ColumnTypeEnum] = None
    assignee_id: Optional[uuid.UUID] = None
    deadline: Optional[datetime] = None
    priority: Optional[TaskEnum] = None


class UpdateTaskDTO(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    department: Optional[DepartmentsEnum] = None
    column: Optional[ColumnTypeEnum] = None
    assignee_id: Optional[uuid.UUID] = None
    deadline: Optional[datetime] = None
    priority: Optional[TaskEnum] = None
    closed: Optional[bool] = None
    insert: Optional[str | uuid.UUID] = None


class GetTaskDTO(BaseModel):
    id: Optional[uuid.UUID] = None
    title: Optional[str] = None
    column: Optional[ColumnTypeEnum] = None
    department: Optional[DepartmentsEnum] = None
    assignee_id: Optional[uuid.UUID] = None
    priority: Optional[TaskEnum] = None
    closed: Optional[bool] = None
    return_in_order: bool = True


class DeleteTaskDTO(BaseModel):
    id: uuid.UUID
