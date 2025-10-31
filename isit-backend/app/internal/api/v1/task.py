import uuid
from typing import Annotated

from fastapi import APIRouter, Depends

from internal.dependencies.auth import get_current_user_dep
from internal.dependencies.task import task_service_dep
from internal.dto.task import TaskOut, CreateTaskDTO, UpdateTaskDTO, GetTaskDTO
from internal.dto.user import UserOut
from internal.services.task import TaskService


TASK_ROUTER = APIRouter(prefix="/tasks", tags=["tasks"])


@TASK_ROUTER.get("/get_one", response_model=TaskOut)
async def get_one_task(
        request_data: Annotated[GetTaskDTO, Depends(GetTaskDTO)],
        service: TaskService = Depends(task_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.get_one(request_data)


@TASK_ROUTER.get("/get_many", response_model=list[TaskOut])
async def get_many_tasks(
        request_data: Annotated[GetTaskDTO, Depends(GetTaskDTO)],
        service: TaskService = Depends(task_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.get_many(request_data)


@TASK_ROUTER.post("/create", response_model=TaskOut)
async def create_task(
        request_data: CreateTaskDTO,
        service: TaskService = Depends(task_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.create(request_data)


@TASK_ROUTER.patch("/update", response_model=TaskOut)
async def update_task(
        task_id: uuid.UUID,
        request_data: UpdateTaskDTO,
        service: TaskService = Depends(task_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    return await service.update(task_id, request_data)


@TASK_ROUTER.delete("/delete")
async def delete_task(
        task_id: uuid.UUID,
        service: TaskService = Depends(task_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    await service.delete(task_id)
    return {"status_code": 204, "message": "deleted"}
