import uuid

from internal.dto.task import TaskOut, CreateTaskDTO, UpdateTaskDTO, GetTaskDTO, DeleteTaskDTO
from internal.repositories.task import TaskRepository


class TaskService:
    def __init__(self, repo: TaskRepository) -> None:
        self.repo = repo

    async def get_one(self, data: GetTaskDTO) -> TaskOut:
        return await self.repo.get_one(data.model_dump(exclude_none=True))

    async def get_many(self, data: GetTaskDTO) -> list[TaskOut]:
        return await self.repo.get_many(data.model_dump(exclude_none=True))

    async def create(self, data: CreateTaskDTO) -> TaskOut:
        return await self.repo.create(data.model_dump(exclude_none=True))

    async def update(self, item_id: uuid.UUID, data: UpdateTaskDTO) -> TaskOut:
        return await self.repo.update(item_id, data.model_dump(exclude_none=True))

    async def delete(self, item_id: uuid.UUID) -> None:
        return await self.repo.delete(item_id)


