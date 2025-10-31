import uuid

from internal.core.types.user import UserRoleEnum
from internal.dto.user import GetUserDTO, UserOut, UpdateUserDTO, RegisterUserDTO, UpdateSelfUserDTO
from internal.repositories.user import UserRepository


class UserService:
    def __init__(self, repo: UserRepository) -> None:
        self.repo = repo

    async def get_one(self, user_data: GetUserDTO) -> UserOut:
        return await self.repo.get_one(user_data.model_dump(exclude_none=True))

    async def get_many(self, user_data: GetUserDTO) -> list[UserOut]:
        return await self.repo.get_many(user_data.model_dump(exclude_none=True))

    async def create_user(self, user_data: RegisterUserDTO) -> UserOut:
        return await self.repo.create(user_data.model_dump(exclude_none=True))

    async def update_user(self, user_id: uuid.UUID, user_data: UpdateUserDTO | UpdateSelfUserDTO) -> UserOut:
        return await self.repo.update(user_id, user_data.model_dump(exclude_none=True))

    async def update_role(self, user_id: uuid.UUID, new_role: UserRoleEnum) -> UserOut:
        return await self.repo.update(user_id, {'role': new_role})

    async def delete_user(self, user_id: uuid.UUID):
        await self.repo.update(user_id, {'deleted': True, 'role': UserRoleEnum.user})
