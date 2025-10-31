import datetime
from typing import Any, Optional

from internal.repositories.shift import ShiftRepository
from internal.repositories.material import MaterialRepository, MaterialRequestRepository


class DashboardService:
    def __init__(
            self,
            shift_repo: ShiftRepository,
            material_repo: MaterialRepository,
            material_request_repo: MaterialRequestRepository,
    ) -> None:
        self.shift_repo = shift_repo
        self.material_repo = material_repo
        self.material_request_repo = material_request_repo

    async def plan_vs_fact(
            self,
            date_start: Optional[datetime.date] = None,
            date_end: Optional[datetime.date] = None,
            shift_type: Optional[str] = None
    ) -> dict:
        totals_by_day = await self.shift_repo.get_totals_by_day_raw(date_start, date_end, shift_type)

        days = []
        planned = []
        actual = []

        for item in totals_by_day:
            days.append(item[0])
            planned.append(item[1])
            actual.append(item[2])

        return {'days': days, 'planned': planned, 'actual': actual}

    async def deficit_top(self, limit: int = 10) -> list[dict[str, Any]]:
        items = await self.material_repo.get_deficit_top(limit=limit)
        result = []
        for m in items:
            deficit = max(0, (m.min_quantity or 0) - (m.current_quantity or 0))
            result.append({
                'id': str(m.id),
                'name': m.name,
                'current_quantity': m.current_quantity,
                'min_quantity': m.min_quantity,
                'deficit': deficit,
                'unit': m.unit.value if hasattr(m.unit, 'value') else m.unit,
            })
        return result

    async def get_deficit_amount(self) -> int:
        return await self.material_repo.get_deficit_amount()

    async def material_requests_queue(self) -> dict:
        reqs = await self.material_request_repo.get_queue()
        overdue_reqs = await self.material_request_repo.get_overdue()
        reqs_count = await self.material_request_repo.get_reqs_amount()

        return {
            'current_requests': reqs,
            'overdue_requests': overdue_reqs,
            'requests_count': reqs_count,
        }
