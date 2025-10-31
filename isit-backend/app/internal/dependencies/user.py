from fastapi.params import Depends
from typing import Annotated

from internal.repositories.user import UserRepository
from internal.services.user import UserService

UserRepositoryDependency = Annotated[UserRepository, Depends(UserRepository)]


def user_service_dep(repo: UserRepositoryDependency):
    return UserService(repo=repo)
