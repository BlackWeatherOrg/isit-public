from fastapi.params import Depends
from typing import Annotated

from internal.repositories.shift import ShiftRepository
from internal.services.shift import ShiftService

ShiftRepositoryDependency = Annotated[ShiftRepository, Depends(ShiftRepository)]


def shift_service_dep(repo: ShiftRepositoryDependency):
    return ShiftService(repo=repo)


