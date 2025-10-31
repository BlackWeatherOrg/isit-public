from typing import Optional
import uuid
from datetime import datetime
from pydantic import BaseModel

from internal.core.types.machines import MachineStatusEnum


class MachineOut(BaseModel):
    id: uuid.UUID
    name: str
    model: Optional[str] = None
    serial_number: Optional[str] = None
    status: MachineStatusEnum
    created_at: datetime
    updated_at: datetime
    last_used_at: Optional[datetime] = None


class SingleMachineOut(MachineOut):
    history: Optional[list] = None


class CreateMachineDTO(BaseModel):
    name: str
    model: Optional[str] = None
    serial_number: Optional[str] = None
    status: MachineStatusEnum


class GetMachineDTO(BaseModel):
    id: Optional[uuid.UUID] = None
    name: Optional[str] = None
    model: Optional[str] = None
    serial_number: Optional[str] = None
    status: Optional[MachineStatusEnum] = None
    last_used_at: Optional[datetime] = None


class UpdateMachineDTO(BaseModel):
    name: Optional[str] = None
    model: Optional[str] = None
    serial_number: Optional[str] = None
    status: Optional[MachineStatusEnum] = None
    last_used_at: Optional[datetime] = None


class DeleteMachineDTO(BaseModel):
    id: Optional[uuid.UUID] = None
    name: Optional[str] = None
    model: Optional[str] = None
    serial_number: Optional[str] = None
