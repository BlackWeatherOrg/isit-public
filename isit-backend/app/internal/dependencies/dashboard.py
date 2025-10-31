from typing import Annotated

from fastapi import Depends

from internal.repositories.material import MaterialRepository, MaterialRequestRepository
from internal.repositories.shift import ShiftRepository
from internal.services.dashboard import DashboardService


ShiftRepositoryDependency = Annotated[ShiftRepository, Depends(ShiftRepository)]
MaterialRepositoryDependency = Annotated[MaterialRepository, Depends(MaterialRepository)]
MaterialRequestRepositoryDependency = Annotated[MaterialRequestRepository, Depends(MaterialRequestRepository)]


def dashboard_service_dep(
        shift_repo: ShiftRepositoryDependency,
        material_repo: MaterialRepositoryDependency,
        material_request_repo: MaterialRequestRepositoryDependency,
):
    return DashboardService(
        shift_repo=shift_repo,
        material_repo=material_repo,
        material_request_repo=material_request_repo,
    )


