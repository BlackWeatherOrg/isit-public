from fastapi.params import Depends
from typing import Annotated

from internal.repositories.machine import MachineRepository
from internal.services.machine import MachineService

MachineRepositoryDependency = Annotated[MachineRepository, Depends(MachineRepository)]


def machine_service_dep(repo: MachineRepositoryDependency):
    return MachineService(repo=repo)


