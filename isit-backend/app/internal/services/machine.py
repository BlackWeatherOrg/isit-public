import uuid

from internal.dto.machine import MachineOut, CreateMachineDTO, UpdateMachineDTO, GetMachineDTO, DeleteMachineDTO
from internal.repositories.machine import MachineRepository


class MachineService:
    def __init__(self, repo: MachineRepository) -> None:
        self.repo = repo

    async def get_one(self, data: GetMachineDTO) -> MachineOut:
        return await self.repo.get_one(data.model_dump(exclude_none=True))

    async def get_many(self, data: GetMachineDTO) -> list[MachineOut]:
        return await self.repo.get_many(data.model_dump(exclude_none=True))

    async def create(self, data: CreateMachineDTO) -> MachineOut:
        return await self.repo.create(data.model_dump(exclude_none=True))

    async def update(self, item_id: uuid.UUID, data: UpdateMachineDTO) -> MachineOut:
        return await self.repo.update(item_id, data.model_dump(exclude_none=True))

    async def delete(self, item_id: uuid.UUID) -> None:
        return await self.repo.delete(item_id)


