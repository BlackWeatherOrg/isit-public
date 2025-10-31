import uuid
from typing import Annotated

from fastapi import APIRouter, Depends, Query

from internal.dependencies.auth import get_current_user_dep
from internal.dependencies.material import material_service_dep, material_request_service_dep
from internal.core.types.materials import UnitEnum, MaterialRequestStatusEnum
from internal.dto.material import (
    MaterialOut,
    CreateMaterialDTO,
    UpdateMaterialDTO,
    GetMaterialDTO,
    MaterialRequestOut,
    CreateMaterialRequestDTO,
    UpdateMaterialRequestDTO,
    GetMaterialRequestDTO,
)
from internal.dto.user import UserOut
from internal.services.material import MaterialService, MaterialRequestService


MATERIAL_ROUTER = APIRouter(prefix="/materials", tags=["materials"])
MATERIAL_REQUEST_ROUTER = APIRouter(prefix="/material_requests", tags=["material_requests"])


@MATERIAL_ROUTER.get("/get_one", response_model=MaterialOut)
async def get_one_material(
        request_data: Annotated[GetMaterialDTO, Depends(GetMaterialDTO)],
        service: MaterialService = Depends(material_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.get_one(request_data)


@MATERIAL_ROUTER.get("/get_many", response_model=list[MaterialOut])
async def get_many_materials(
        request_data: Annotated[GetMaterialDTO, Depends(GetMaterialDTO)],
        service: MaterialService = Depends(material_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.get_many(request_data)


@MATERIAL_ROUTER.post("/create", response_model=MaterialOut)
async def create_material(
        request_data: CreateMaterialDTO,
        service: MaterialService = Depends(material_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.create(request_data)


@MATERIAL_ROUTER.patch("/update", response_model=MaterialOut)
async def update_material(
        material_id: uuid.UUID,
        request_data: UpdateMaterialDTO,
        service: MaterialService = Depends(material_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.update(material_id, request_data)


@MATERIAL_ROUTER.delete("/delete")
async def delete_material(
        material_id: uuid.UUID,
        service: MaterialService = Depends(material_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    await service.delete(material_id)
    return {"status_code": 204, "message": "deleted"}

@MATERIAL_ROUTER.get("/get_units", response_model=list[str])
async def get_units():
    return UnitEnum.values_list()


@MATERIAL_REQUEST_ROUTER.get("/get_one", response_model=MaterialRequestOut)
async def get_one_material_request(
        request_data: Annotated[GetMaterialRequestDTO, Depends(GetMaterialRequestDTO)],
        service: MaterialRequestService = Depends(material_request_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.get_one(request_data)


@MATERIAL_REQUEST_ROUTER.get("/get_many", response_model=list[MaterialRequestOut])
async def get_many_material_requests(
        request_data: Annotated[GetMaterialRequestDTO, Depends(GetMaterialRequestDTO)],
        material_ids: list[uuid.UUID] = Query(default_factory=list),
        service: MaterialRequestService = Depends(material_request_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.get_many(request_data, material_ids)


@MATERIAL_REQUEST_ROUTER.post("/create", response_model=MaterialRequestOut)
async def create_material_request(
        request_data: CreateMaterialRequestDTO,
        service: MaterialRequestService = Depends(material_request_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.create(request_data)


@MATERIAL_REQUEST_ROUTER.patch("/update", response_model=MaterialRequestOut)
async def update_material_request(
        request_id: uuid.UUID,
        request_data: UpdateMaterialRequestDTO,
        material_request_service: MaterialRequestService = Depends(material_request_service_dep),
        material_service: MaterialService = Depends(material_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    updated_material_request = await material_request_service.update(request_id, request_data)
    if updated_material_request.status == MaterialRequestStatusEnum.completed:
        for mat in updated_material_request.materials:
            await material_service.update(mat.id, UpdateMaterialDTO(current_quantity=mat.current_quantity + mat.quantity))
        updated_material_request = await material_request_service.get_one(GetMaterialRequestDTO(id=request_id))

    return updated_material_request


@MATERIAL_REQUEST_ROUTER.delete("/delete")
async def delete_material_request(
        request_id: uuid.UUID,
        service: MaterialRequestService = Depends(material_request_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    await service.delete(request_id)
    return {"status_code": 204, "message": "deleted"}
