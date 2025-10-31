from typing import Optional
import uuid
from datetime import datetime, date

from pydantic import BaseModel

from internal.core.types.shifts import DaysEnum, ShiftTypeEnum
from internal.dto.machine import MachineOut
from internal.dto.user import UserOut


class ShiftOut(BaseModel):
    id: uuid.UUID
    name: str
    description: Optional[str] = None
    start_time: datetime
    end_time: datetime
    shift_type: str
    production_plan: Optional[str] = None
    target_quantity: Optional[float] = None
    factual_quantity: Optional[float] = None
    type: ShiftTypeEnum
    supervisor: Optional[UserOut] = None
    executors: list[UserOut]
    machines: list[MachineOut]
    created_at: datetime
    updated_at: datetime


class CreateShiftDTO(BaseModel):
    name: str
    description: Optional[str] = None
    start_time: datetime
    end_time: datetime
    shift_type: str
    production_plan: Optional[str] = None
    target_quantity: Optional[float] = None
    factual_quantity: Optional[float] = None
    type: ShiftTypeEnum
    supervisor_id: Optional[uuid.UUID] = None
    machine_ids: Optional[list[uuid.UUID]] = None
    executor_ids: Optional[list[uuid.UUID]] = None
    repeat_day: Optional[DaysEnum] = None
    repeat_until: Optional[date] = None


class UpdateShiftDTO(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    shift_type: Optional[str] = None
    production_plan: Optional[str] = None
    factual_quantity: Optional[float] = None
    type: Optional[ShiftTypeEnum] = None
    supervisor_id: Optional[uuid.UUID] = None
    executor_ids: Optional[list[uuid.UUID]] = None
    machine_ids: Optional[list[uuid.UUID]] = None


class GetShiftDTO(BaseModel):
    id: Optional[uuid.UUID] = None
    name: Optional[str] = None
    shift_type: Optional[str] = None
    type: Optional[ShiftTypeEnum] = None
    supervisor_id: Optional[uuid.UUID] = None


class DeleteShiftDTO(BaseModel):
    id: uuid.UUID
