import uuid
from typing import Annotated

from fastapi import APIRouter, Depends
from fastapi.params import Query

from internal.dependencies.auth import get_current_user_dep
from internal.dependencies.shift import shift_service_dep
from internal.dto.shift import ShiftOut, CreateShiftDTO, UpdateShiftDTO, GetShiftDTO
from internal.dto.user import UserOut
from internal.services.shift import ShiftService


SHIFT_ROUTER = APIRouter(prefix="/shifts", tags=["shifts"])


@SHIFT_ROUTER.get("/get_one", response_model=ShiftOut)
async def get_one_shift(
        request_data: Annotated[GetShiftDTO, Depends(GetShiftDTO)],
        service: ShiftService = Depends(shift_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.get_one(request_data)


@SHIFT_ROUTER.get("/get_many", response_model=list[ShiftOut])
async def get_many_shifts(
        request_data: Annotated[GetShiftDTO, Depends(GetShiftDTO)],
        executor_ids: list[uuid.UUID] = Query(default_factory=list),
        machine_ids: list[uuid.UUID] = Query(default_factory=list),
        service: ShiftService = Depends(shift_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.get_many(request_data, executor_ids=executor_ids, machine_ids=machine_ids)


@SHIFT_ROUTER.post("/create", response_model=ShiftOut|list[ShiftOut])
async def create_shift(
        request_data: CreateShiftDTO,
        service: ShiftService = Depends(shift_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.create(request_data)

@SHIFT_ROUTER.patch("/update", response_model=ShiftOut)
async def update_shift(
        shift_id: uuid.UUID,
        request_data: UpdateShiftDTO,
        service: ShiftService = Depends(shift_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.update(shift_id, request_data)


@SHIFT_ROUTER.delete("/delete")
async def delete_shift(
        shift_id: uuid.UUID,
        service: ShiftService = Depends(shift_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    await service.delete(shift_id)
    return {"status_code": 204, "message": "deleted"}
