from internal.core.auth import create_access_token, verify_password, hash_password
from internal.core.exceptions import InvalidCredentialsError
from internal.dto.user import RegisterUserDTO, LoginUserDTO, UserOut, ChangePasswordDTO
from internal.repositories.user import UserRepository


class AuthService:
    def __init__(self, repo: UserRepository):
        self.repository = repo

    async def register(self, data: RegisterUserDTO) -> tuple[UserOut, str]:
        user = await self.repository.create(data.model_dump())
        token = create_access_token(str(user.id))
        return user, token

    async def login(self, data: LoginUserDTO) -> tuple[UserOut, str]:
        user: UserOut = await self.repository.get_one({'email': data.email})
        user_password_hash = await self.repository.get_password_hash(user.id)
        if not user or not verify_password(data.password, user_password_hash):
            raise InvalidCredentialsError
        token = create_access_token(str(user.id))
        return user, token

    async def change_password(self, user: UserOut, data: ChangePasswordDTO):
        user_password_hash = await self.repository.get_password_hash(user.id)
        if not user or not verify_password(data.old_password, user_password_hash):
            raise InvalidCredentialsError

        await self.repository.update(user.id, {'password': hash_password(data.new_password)})
