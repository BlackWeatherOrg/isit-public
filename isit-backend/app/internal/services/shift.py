import uuid
import datetime

from internal.core.types.shifts import DaysEnum
from internal.dto.shift import ShiftOut, CreateShiftDTO, UpdateShiftDTO, GetShiftDTO, DeleteShiftDTO
from internal.repositories.shift import ShiftRepository


day_num = {
    'Пн': 0,
    'Вт': 1,
    'Ср': 2,
    'Чт': 3,
    'Пт': 4,
    'Сб': 5,
    'Вск': 6,
}

class ShiftService:
    def __init__(self, repo: ShiftRepository) -> None:
        self.repo = repo

    async def get_one(self, data: GetShiftDTO) -> ShiftOut:
        return await self.repo.get_one(data.model_dump(exclude_none=True))

    async def get_many(
            self,
            data: GetShiftDTO,
            executor_ids: list[uuid.UUID] = None,
            machine_ids: list[uuid.UUID] = None,
            sort_by: str = None,
            descending: bool = None,
    ) -> list[ShiftOut]:
        data = data.model_dump(exclude_none=True)
        if executor_ids:
            data['executor_ids'] = executor_ids
        if machine_ids:
            data['machine_ids'] = machine_ids
        return await self.repo.get_many(data, sort_by, descending)

    async def create(self, data: CreateShiftDTO) -> ShiftOut | list[ShiftOut]:
        data_dict = data.model_dump(exclude_none=True)
        repeat_day = data_dict.pop("repeat_day", None)
        repeat_until = data_dict.pop("repeat_until", None)

        if not repeat_day or not repeat_until:
            return await self.repo.create(data_dict)

        if isinstance(repeat_until, datetime.date) and not isinstance(repeat_until, datetime.datetime):
            repeat_until = datetime.datetime.combine(repeat_until, datetime.time.min)

        if repeat_until.tzinfo is not None:
            repeat_until = repeat_until.replace(tzinfo=None)

        start_time = data_dict["start_time"]
        if start_time.tzinfo is not None:
            start_time = start_time.replace(tzinfo=None)

        first_needed_date = self.next_weekday(start_time, repeat_day)

        dates = []
        cur_date = first_needed_date
        while cur_date <= repeat_until:
            dates.append(cur_date)
            cur_date += datetime.timedelta(days=7)

        if first_needed_date != start_time:
            dates.insert(0, start_time)

        created_shifts = []
        for date in dates:
            tmp_data = CreateShiftDTO(**data_dict)
            new_data = tmp_data.model_copy(
                update={
                    "start_time": date,
                }
            )
            created_shift = await self.repo.create(new_data.model_dump(exclude_none=True))
            created_shifts.append(created_shift)
        return created_shifts

    async def update(self, item_id: uuid.UUID, data: UpdateShiftDTO) -> ShiftOut:
        return await self.repo.update(item_id, data.model_dump(exclude_none=True))

    async def delete(self, item_id: uuid.UUID) -> None:
        return await self.repo.delete(item_id)

    @staticmethod
    def next_weekday(d, weekday: DaysEnum):
        weekday = day_num[weekday.value]

        days_ahead = weekday - d.weekday()
        if days_ahead < 0:
            days_ahead += 7
        return d + datetime.timedelta(days_ahead)


