import datetime
from typing import Annotated, Optional

from fastapi import APIRouter, Depends

from internal.api.v1.schemas.response.dashboard import DashboardResponseAll
from internal.core.types.shifts import ShiftTypeEnum
from internal.dependencies.auth import get_current_user_dep
from internal.dependencies.dashboard import dashboard_service_dep
from internal.dto.user import UserOut
from internal.services.dashboard import DashboardService


DASHBOARD_ROUTER = APIRouter(prefix="/dashboards", tags=["dashboards"])


@DASHBOARD_ROUTER.get("/get_all", response_model=DashboardResponseAll)
async def get_dashboards(
        service: Annotated[DashboardService, Depends(dashboard_service_dep)],
        date_start: Optional[datetime.date] = None,
        date_end: Optional[datetime.date] = None,
        user: UserOut = Depends(get_current_user_dep)
):
    plan_vs_fact = await service.plan_vs_fact(date_start, date_end)
    plan_vs_fact_extracting = await service.plan_vs_fact(date_start, date_end, ShiftTypeEnum.EXTRACTIVE.name)
    plan_vs_fact_processing = await service.plan_vs_fact(date_start, date_end, ShiftTypeEnum.PROCESSING.name)
    plan_vs_fact_corporate = await service.plan_vs_fact(date_start, date_end, ShiftTypeEnum.CORPORATE.name)
    top_deficit_positions = await service.deficit_top(limit=10)
    deficit_amount = await service.get_deficit_amount()
    material_requests_queue = await service.material_requests_queue()

    return DashboardResponseAll(
        message="ok",
        status_code=200,
        plan_vs_fact=plan_vs_fact,
        plan_vs_fact_extracting=plan_vs_fact_extracting,
        plan_vs_fact_processing=plan_vs_fact_processing,
        plan_vs_fact_corporate=plan_vs_fact_corporate,
        top_deficit_positions=top_deficit_positions,
        material_requests_queue=material_requests_queue,
        deficit_amount=deficit_amount
    )
