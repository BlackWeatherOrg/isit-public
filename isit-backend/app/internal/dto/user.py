from typing import Optional
import uuid
from datetime import datetime
from pydantic import BaseModel, field_validator

from internal.core.auth import hash_password
from internal.core.types.departments import DepartmentsEnum
from internal.core.types.positions import PositionsEnum
from internal.core.types.user import UserRoleEnum


class UserOut(BaseModel):
    id: uuid.UUID
    email: str
    username: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    middle_name: Optional[str] = None
    role: UserRoleEnum
    telephone: Optional[str] = None
    department: Optional[DepartmentsEnum] = None
    position: Optional[PositionsEnum] = None
    hiring_date: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime


class SingleUserOut(UserOut):
    shifts: Optional[list] = None
    department_shifts: Optional[list] = None


class GetUserDTO(BaseModel):
    id: Optional[uuid.UUID] = None
    email: Optional[str] = None
    username: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    middle_name: Optional[str] = None
    role: Optional[UserRoleEnum] = None
    telephone: Optional[str] = None
    department: Optional[DepartmentsEnum] = None
    position: Optional[PositionsEnum] = None


class UpdateUserDTO(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    middle_name: Optional[str] = None
    telephone: Optional[str] = None
    department: Optional[DepartmentsEnum] = None
    position: Optional[PositionsEnum] = None


class UpdateSelfUserDTO(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    middle_name: Optional[str] = None
    telephone: Optional[str] = None


class DeleteUserDTO(BaseModel):
    id: uuid.UUID


class LoginUserDTO(BaseModel):
    email: str
    password: str


class ChangePasswordDTO(BaseModel):
    old_password: str
    new_password: str


class SetUserRoleDTO(BaseModel):
    user_id: uuid.UUID
    new_role: UserRoleEnum


class RegisterUserDTO(BaseModel):
    email: str
    password: str
    first_name: str
    last_name: str
    middle_name: Optional[str] = None
    telephone: str

    @field_validator('password')
    @classmethod
    def password_hash(cls, v):
        if v is not None:
            return hash_password(v)
