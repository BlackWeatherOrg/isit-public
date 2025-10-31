from typing import Optional
import uuid
from datetime import datetime
from pydantic import BaseModel

from internal.core.types.materials import UnitEnum, MaterialRequestStatusEnum
from internal.dto.user import UserOut


class MaterialOut(BaseModel):
    id: uuid.UUID
    name: str
    description: Optional[str] = None
    unit: UnitEnum
    current_quantity: float
    min_quantity: float
    max_quantity: Optional[float] = None
    created_at: datetime
    updated_at: datetime


class MaterialWQOut(MaterialOut):
    quantity: float


class CreateMaterialDTO(BaseModel):
    name: str
    description: Optional[str] = None
    unit: UnitEnum
    current_quantity: float
    min_quantity: float

class UpdateMaterialDTO(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    unit: Optional[UnitEnum] = None
    current_quantity: Optional[float] = None
    min_quantity: Optional[float] = None
    max_quantity: Optional[float] = None

class GetMaterialDTO(BaseModel):
    id: Optional[uuid.UUID] = None
    name: Optional[str] = None
    description: Optional[str] = None
    unit: Optional[UnitEnum] = None
    current_quantity: Optional[float] = None
    min_quantity: Optional[float] = None
    max_quantity: Optional[float] = None

class DeleteMaterialDTO(BaseModel):
    id: Optional[uuid.UUID] = None
    name: Optional[str] = None


class MaterialRequestOut(BaseModel):
    id: uuid.UUID
    user: UserOut
    title: str
    description: Optional[str] = None
    status: MaterialRequestStatusEnum
    required_date: datetime
    materials: Optional[list[MaterialOut|MaterialWQOut]] = None
    delivery_date: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime


class CreateMaterialRequestDTO(BaseModel):
    user_id: uuid.UUID
    title: str
    description: Optional[str] = None
    material_ids: Optional[dict[uuid.UUID, float]] = None
    required_date: datetime


class UpdateMaterialRequestDTO(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[MaterialRequestStatusEnum] = None
    required_date: Optional[datetime] = None
    delivery_date: Optional[datetime] = None
    material_ids: Optional[dict[uuid.UUID, float]] = None


class GetMaterialRequestDTO(BaseModel):
    id: Optional[uuid.UUID] = None
    user_id: Optional[uuid.UUID] = None
    status: Optional[MaterialRequestStatusEnum] = None


class DeleteMaterialRequestDTO(BaseModel):
    id: uuid.UUID
