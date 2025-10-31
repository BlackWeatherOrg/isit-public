import uuid
from sqlalchemy.sql import text as sa_text

from datetime import datetime

from sqlalchemy import String, func, Enum, Text, ForeignKey, Integer, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID

from internal.core.types.departments import DepartmentsEnum
from internal.core.types.tasks import TaskEnum, ColumnTypeEnum
from internal.repositories.db.models import BaseOrm, User
from internal.dto.task import TaskOut


class Task(BaseOrm):
    __tablename__ = "tasks"

    id: Mapped[uuid.UUID] = mapped_column(UUID, primary_key=True, server_default=sa_text('gen_random_uuid()'))

    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=True)

    department: Mapped[DepartmentsEnum] = mapped_column(Enum(DepartmentsEnum), nullable=False)

    column: Mapped[ColumnTypeEnum] = mapped_column(Enum(ColumnTypeEnum), default=ColumnTypeEnum.backlog, nullable=False)
    order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)

    assignee_id: Mapped[uuid.UUID] = mapped_column(UUID, ForeignKey('public.users.id'), nullable=True)
    assignee: Mapped['User'] = relationship(
        lazy='selectin'
    )

    deadline: Mapped[datetime] = mapped_column(nullable=True)

    priority: Mapped[TaskEnum] = mapped_column(Enum(TaskEnum), nullable=True)

    closed: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)

    created_at: Mapped[datetime] = mapped_column(server_default=func.now(), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(server_default=func.now(), onupdate=func.now(), nullable=False)

    def to_dto(self) -> TaskOut:
        return TaskOut(
            id=self.id,
            title=self.title,
            description=self.description,
            department=self.department,
            column=self.column,
            order=self.order,
            assignee=self.assignee.to_dto() if self.assignee else None,
            deadline=self.deadline,
            priority=self.priority,
            closed=self.closed,
            created_at=self.created_at,
            updated_at=self.updated_at,
        )
