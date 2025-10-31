import uuid
from sqlalchemy.sql import text as sa_text

from datetime import datetime

from sqlalchemy import String, func, Enum, ForeignKey, Text, Table, Column, Float
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID

from internal.core.types.shifts import ShiftTypeEnum
from internal.repositories.db.models import BaseOrm
from internal.dto.shift import ShiftOut


class Shift(BaseOrm):
    __tablename__ = "shifts"

    id: Mapped[uuid.UUID] = mapped_column(UUID, primary_key=True, server_default=sa_text('gen_random_uuid()'))

    name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=True)

    start_time: Mapped[datetime] = mapped_column(nullable=False)
    end_time: Mapped[datetime] = mapped_column(nullable=False)

    # potential for enum day, night, morning, evening
    shift_type: Mapped[str] = mapped_column(String(50), nullable=False)

    production_plan: Mapped[str] = mapped_column(Text, nullable=True)
    target_quantity: Mapped[float] = mapped_column(Float, nullable=True)
    factual_quantity: Mapped[float] = mapped_column(Float, nullable=True)

    type: Mapped[ShiftTypeEnum] = mapped_column(Enum(ShiftTypeEnum), nullable=False, server_default='EXTRACTIVE')

    machines: Mapped[list['Machine']] = relationship(
        secondary='shifts_machines',
        back_populates='shifts',
        lazy='selectin'
    )

    supervisor_id: Mapped[uuid.UUID] = mapped_column(UUID, ForeignKey('public.users.id'), nullable=True)
    supervisor: Mapped['User'] = relationship('User', foreign_keys=[supervisor_id], lazy='selectin')

    executors: Mapped[list['User']] = relationship(
        secondary='shifts_executors',
        back_populates='shifts',
        lazy='selectin'
    )

    created_at: Mapped[datetime] = mapped_column(server_default=func.now(), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(server_default=func.now(), onupdate=func.now(), nullable=False)

    def to_dto(self) -> ShiftOut:
        return ShiftOut(
            id=self.id,
            name=self.name,
            description=self.description,
            start_time=self.start_time,
            end_time=self.end_time,
            shift_type=self.shift_type,
            production_plan=self.production_plan,
            target_quantity=self.target_quantity,
            factual_quantity=self.factual_quantity,
            type=self.type,
            supervisor=self.supervisor.to_dto() if self.supervisor else None,
            executors=[e.to_dto() for e in self.executors],
            machines=[m.to_dto() for m in self.machines],
            created_at=self.created_at,
            updated_at=self.updated_at,
        )


shifts_machines = Table(
    'shifts_machines',
    BaseOrm.metadata,
    Column('shift_id', ForeignKey('public.shifts.id'), primary_key=True),
    Column('machines_id', ForeignKey('public.machines.id'), primary_key=True),
)

shifts_executors = Table(
    'shifts_executors',
    BaseOrm.metadata,
    Column('shift_id', ForeignKey('public.shifts.id'), primary_key=True),
    Column('executor_id', ForeignKey('public.users.id'), primary_key=True),
)

from .machine import Machine
from .user import User
