import uuid
from typing import Annotated

from fastapi import APIRouter, Depends

from internal.dependencies.auth import get_current_user_dep
from internal.dependencies.machine import machine_service_dep
from internal.dependencies.shift import shift_service_dep
from internal.dto.machine import MachineOut, CreateMachineDTO, UpdateMachineDTO, GetMachineDTO, SingleMachineOut
from internal.dto.shift import GetShiftDTO
from internal.dto.user import UserOut
from internal.services.machine import MachineService
from internal.services.shift import ShiftService

MACHINE_ROUTER = APIRouter(prefix="/machines", tags=["machines"])


@MACHINE_ROUTER.get("/get_one", response_model=SingleMachineOut)
async def get_one_machine(
        request_data: Annotated[GetMachineDTO, Depends(GetMachineDTO)],
        machine_service: MachineService = Depends(machine_service_dep),
        shift_service: ShiftService = Depends(shift_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    machine = await machine_service.get_one(request_data)
    history = await shift_service.get_many(GetShiftDTO(), machine_ids=[machine.id], sort_by='end_time', descending=True)

    return SingleMachineOut(
        **machine.model_dump(exclude_none=True),
        history=history,
    )


@MACHINE_ROUTER.get("/get_many", response_model=list[MachineOut])
async def get_many_machines(
        request_data: Annotated[GetMachineDTO, Depends(GetMachineDTO)],
        service: MachineService = Depends(machine_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.get_many(request_data)


@MACHINE_ROUTER.post("/create", response_model=MachineOut)
async def create_machine(
        request_data: CreateMachineDTO,
        service: MachineService = Depends(machine_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.create(request_data)


@MACHINE_ROUTER.patch("/update", response_model=MachineOut)
async def update_machine(
        machine_id: uuid.UUID,
        request_data: UpdateMachineDTO,
        service: MachineService = Depends(machine_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.update(machine_id, request_data)


@MACHINE_ROUTER.delete("/delete")
async def delete_machine(
        machine_id: uuid.UUID,
        service: MachineService = Depends(machine_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    await service.delete(machine_id)
    return {"status_code": 204, "message": "deleted"}


