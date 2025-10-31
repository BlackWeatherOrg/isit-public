import uuid
from typing import Optional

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
from internal.repositories.material import MaterialRepository, MaterialRequestRepository


class MaterialService:
    def __init__(self, repo: MaterialRepository) -> None:
        self.repo = repo

    async def get_one(self, data: GetMaterialDTO) -> MaterialOut:
        return await self.repo.get_one(data.model_dump(exclude_none=True))

    async def get_many(self, data: GetMaterialDTO) -> list[MaterialOut]:
        return await self.repo.get_many(data.model_dump(exclude_none=True))

    async def create(self, data: CreateMaterialDTO) -> MaterialOut:
        return await self.repo.create(data.model_dump(exclude_none=True))

    async def update(self, item_id: uuid.UUID, data: UpdateMaterialDTO) -> MaterialOut:
        return await self.repo.update(item_id, data.model_dump(exclude_none=True))

    async def delete(self, item_id: uuid.UUID) -> None:
        return await self.repo.delete(item_id)


class MaterialRequestService:
    def __init__(self, repo: MaterialRequestRepository) -> None:
        self.repo = repo

    async def get_one(self, data: GetMaterialRequestDTO) -> MaterialRequestOut:
        return await self.repo.get_one(data.model_dump(exclude_none=True))

    async def get_many(self, data: GetMaterialRequestDTO, material_ids: Optional[list[uuid.UUID]] = None) -> list[MaterialRequestOut]:
        data = data.model_dump(exclude_none=True)
        if material_ids:
            data['material_ids'] = material_ids
        return await self.repo.get_many(data)

    async def create(self, data: CreateMaterialRequestDTO) -> MaterialRequestOut:
        return await self.repo.create(data.model_dump(exclude_none=True))

    async def update(self, item_id: uuid.UUID, data: UpdateMaterialRequestDTO) -> MaterialRequestOut:
        return await self.repo.update(item_id, data.model_dump(exclude_none=True))

    async def delete(self, item_id: uuid.UUID) -> None:
        return await self.repo.delete(item_id)


