import uuid
from sqlalchemy.sql import text as sa_text

from datetime import datetime

from sqlalchemy import String, func, Enum
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID

from internal.core.types.departments import DepartmentsEnum
from internal.core.types.machines import MachineStatusEnum
from internal.dto.machine import MachineOut
from internal.repositories.db.models import BaseOrm


class Machine(BaseOrm):
    __tablename__ = "machines"

    id: Mapped[uuid.UUID] = mapped_column(UUID, primary_key=True, server_default=sa_text('gen_random_uuid()'))

    name: Mapped[str] = mapped_column(String(255), nullable=False)
    model: Mapped[str] = mapped_column(String(255), nullable=True)
    serial_number: Mapped[str] = mapped_column(String(100), unique=True, nullable=True)

    status: Mapped[MachineStatusEnum] = mapped_column(Enum(MachineStatusEnum), default=MachineStatusEnum.available)

    department: Mapped[DepartmentsEnum] = mapped_column(Enum(DepartmentsEnum), nullable=True)

    shifts: Mapped[list['Shift']] = relationship(
        secondary='shifts_machines',
        back_populates='machines',
        lazy='selectin'
    )

    created_at: Mapped[datetime] = mapped_column(server_default=func.now(), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(server_default=func.now(), onupdate=func.now(), nullable=False)
    last_used_at: Mapped[datetime] = mapped_column(nullable=True)

    def to_dto(self) -> MachineOut:
        return MachineOut(
            id=self.id,
            name=self.name,
            model=self.model,
            serial_number=self.serial_number,
            status=self.status,
            created_at=self.created_at,
            updated_at=self.updated_at,
            last_used_at=self.last_used_at,
        )

from .shift import Shift
