import datetime
import uuid
from typing import Optional

from sqlalchemy import select, insert, update, delete, desc, text as sa_text
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import selectinload

from internal.core.exceptions import AlreadyExistException, NotFoundError
from internal.repositories.db.base import BaseSQLAlchemyRepository
from internal.repositories.db.models import User, Machine
from internal.repositories.db.models.shift import Shift, shifts_executors, shifts_machines


class ShiftRepository(BaseSQLAlchemyRepository):
    model = Shift
    shifts_executors_model = shifts_executors
    shifts_machines_model = shifts_machines

    async def create(self, data: dict):
        data = self._normalize_payload(data)
        executor_ids = data.pop('executor_ids', [])
        machine_ids = data.pop('machine_ids', [])

        query = insert(self.model).values(**data).returning(self.model)

        try:
            result = await self._execute_query(query, commit=True)
        except IntegrityError:
            raise AlreadyExistException
        item = result.scalar_one()

        if executor_ids:
            query = insert(self.shifts_executors_model).values([
                {'shift_id': item.id, 'executor_id': executor_id}
                for executor_id in executor_ids
            ])
            await self._execute_query(query, commit=True)

        if machine_ids:
            query = insert(self.shifts_machines_model).values([
                {'shift_id': item.id, 'machines_id': machine_id}
                for machine_id in machine_ids
            ])
            await self._execute_query(query, commit=True)

        query = (
            select(self.model)
            .where(self.model.id == item.id)
            .options(
                selectinload(self.model.supervisor)
            )
        )
        result = await self._execute_query(query)
        item = result.scalar_one()

        return item.to_dto()

    async def update(self, item_id: uuid.UUID, data: dict):
        update_data = {k: v for k, v in data.items() if v is not None}
        update_data = self._normalize_payload(update_data)

        executor_ids = update_data.pop('executor_ids', None)
        machine_ids = update_data.pop('machine_ids', None)

        if update_data:
            query = update(self.model).where(self.model.id == item_id).values(**update_data).returning(self.model)
            result = await self._execute_query(query, commit=True)
            item = result.scalar_one_or_none()

            if not item:
                raise NotFoundError
        else:
            item = await self.get_one({'id': item_id})
            if not item:
                raise NotFoundError

        if executor_ids is not None:
            delete_query = delete(self.shifts_executors_model).where(
                self.shifts_executors_model.c.shift_id == item_id
            )
            await self._execute_query(delete_query, commit=True)

            if executor_ids:
                insert_query = insert(self.shifts_executors_model).values([
                    {'shift_id': item_id, 'executor_id': executor_id}
                    for executor_id in executor_ids
                ])
                await self._execute_query(insert_query, commit=True)

        if machine_ids is not None:
            delete_query = delete(self.shifts_machines_model).where(
                self.shifts_machines_model.c.shift_id == item_id
            )
            await self._execute_query(delete_query, commit=True)

            if machine_ids:
                insert_query = insert(self.shifts_machines_model).values([
                    {'shift_id': item_id, 'machines_id': machine_id}
                    for machine_id in machine_ids
                ])
                await self._execute_query(insert_query, commit=True)

        query = (
            select(self.model)
            .where(self.model.id == item_id)
            .options(
                selectinload(self.model.machines),
                selectinload(self.model.executors),
                selectinload(self.model.supervisor)
            )
        )
        result = await self._execute_query(query)
        updated_item = result.scalar_one()

        return updated_item.to_dto()

    async def get_many(self, data: dict, sort_by: str = None, descending: bool = False):
        data = self._normalize_payload(data)
        executor_ids = data.pop('executor_ids', [])
        machine_ids = data.pop('machine_ids', [])

        query = select(self.model).filter_by(**data)
        if executor_ids:
            query = (
                query.join(self.model.executors)
                .filter(User.id.in_(executor_ids))
            )
        if machine_ids:
            query = (
                query.join(self.model.machines)
                .where(Machine.id.in_(machine_ids))
            )

        if sort_by:
            if descending:
                query = query.order_by(desc(sort_by))
            else:
                query = query.order_by(sort_by)

        result = await self._execute_query(query)
        items = result.scalars().all()

        return [item.to_dto() for item in items]

    async def get_totals_by_day_raw(self, date_start: Optional[datetime.date] = None, date_end: Optional[datetime.date] = None, shift_type: Optional[str] = None) -> list[tuple[datetime.date, float, float]]:
        sql = sa_text(
            """
            SELECT
              (start_time::date) AS day,
              SUM(target_quantity)   AS target_quantity,
              SUM(factual_quantity)  AS factual_quantity
            FROM public.shifts
            WHERE
              target_quantity IS NOT NULL
              AND factual_quantity IS NOT NULL
              AND (cast(:date_start as date) IS NULL OR start_time::date >= :date_start)
              AND (cast(:date_end as date) IS NULL OR start_time::date <= :date_end)
              AND (cast(:shift_type as public.shifttypeenum) is NULL or type = :shift_type)
            GROUP BY (start_time::date)
            ORDER BY (start_time::date)
            """
        )

        async with self.session() as session:
            result = await session.execute(sql, {
                'date_start': date_start,
                'date_end': date_end,
                'shift_type': shift_type,
            })
            rows = result.mappings().all()

        return [
            (row['day'], row['target_quantity'], row['factual_quantity'])
            for row in rows
        ]
