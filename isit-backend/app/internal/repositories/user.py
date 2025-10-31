from sqlalchemy import select

from internal.repositories.db.base import BaseSQLAlchemyRepository
from internal.repositories.db.models.user import User


class UserRepository(BaseSQLAlchemyRepository):
    model = User

    async def get_password_hash(self, user_id):
        query = select(self.model).where(self.model.id == user_id)
        result = await self._execute_query(query)
        item = result.scalar_one_or_none()

        return item.password
