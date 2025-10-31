from fastapi.params import Depends
from typing import Annotated

from internal.repositories.material import MaterialRepository, MaterialRequestRepository
from internal.services.material import MaterialService, MaterialRequestService

MaterialRepositoryDependency = Annotated[MaterialRepository, Depends(MaterialRepository)]
MaterialRequestRepositoryDependency = Annotated[MaterialRequestRepository, Depends(MaterialRequestRepository)]


def material_service_dep(repo: MaterialRepositoryDependency):
    return MaterialService(repo=repo)


def material_request_service_dep(repo: MaterialRequestRepositoryDependency):
    return MaterialRequestService(repo=repo)


