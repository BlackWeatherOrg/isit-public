import uuid
from sqlalchemy.sql import text as sa_text

from datetime import datetime

from sqlalchemy import String, func, Enum
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID

from internal.core.types.departments import DepartmentsEnum
from internal.core.types.positions import PositionsEnum
from internal.core.types.user import UserRoleEnum
from internal.dto.user import UserOut
from internal.repositories.db.models import BaseOrm


class User(BaseOrm):
    __tablename__ = "users"

    id: Mapped[uuid.UUID] = mapped_column(UUID, primary_key=True, server_default=sa_text('gen_random_uuid()'))

    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    username: Mapped[str] = mapped_column(String(64), unique=True, nullable=True)
    password: Mapped[str] = mapped_column(String(255), nullable=False)

    first_name: Mapped[str] = mapped_column(String(30), nullable=True)
    last_name: Mapped[str] = mapped_column(String(30), nullable=True)
    middle_name: Mapped[str] = mapped_column(String(30), nullable=True)

    role: Mapped[UserRoleEnum] = mapped_column(Enum(UserRoleEnum), default=UserRoleEnum.user)

    department: Mapped[DepartmentsEnum] = mapped_column(Enum(DepartmentsEnum), nullable=True)
    position: Mapped[PositionsEnum] = mapped_column(Enum(PositionsEnum), nullable=True)
    telephone: Mapped[str] = mapped_column(String(20), unique=True, nullable=True)

    hiring_date: Mapped[datetime] = mapped_column(nullable=True)
    created_at: Mapped[datetime] = mapped_column(server_default=func.now(), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(server_default=func.now(), onupdate=func.now(), nullable=False)
    deleted: Mapped[bool] = mapped_column(default=False, server_default='f')

    shifts: Mapped[list['Shift']] = relationship(
        secondary='shifts_executors',
        back_populates='executors',
        lazy='selectin'
    )

    def to_dto(self) -> UserOut:
        return UserOut(
            id=self.id,
            email=self.email,
            username=self.username,
            first_name=self.first_name,
            last_name=self.last_name,
            middle_name=self.middle_name,
            role=self.role,
            department=self.department,
            position=self.position,
            telephone=self.telephone,
            hiring_date=self.hiring_date,
            created_at=self.created_at,
            updated_at=self.updated_at,
        )

from .shift import Shift
