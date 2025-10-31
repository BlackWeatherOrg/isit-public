from fastapi import APIRouter

from internal.core.types.departments import DepartmentsEnum
from internal.core.types.positions import PositionsEnum

DEPARTMENTS_ROUTER = APIRouter(prefix="/departments", tags=["departments"])
POSITIONS_ROUTER = APIRouter(prefix="/positions", tags=["positions"])


@DEPARTMENTS_ROUTER.get("/get_all", response_model=list[str])
async def get_departments():
    return DepartmentsEnum.values_list()


@POSITIONS_ROUTER.get("/get_all", response_model=list[str])
async def get_positions():
    return PositionsEnum.values_list()
