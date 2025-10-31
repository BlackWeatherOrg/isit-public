import uuid

from sqlalchemy import select, func, update as sa_update, insert as sa_insert

from internal.repositories.db.base import BaseSQLAlchemyRepository
from internal.repositories.db.models.task import Task


class TaskRepository(BaseSQLAlchemyRepository):
    model = Task

    async def _get_max_order(self, session, department, column) -> int:
        query = select(func.max(self.model.order)).where(
            self.model.department == department,
            self.model.column == column,
        )
        result = await session.execute(query)
        max_order = result.scalar()
        return max_order if max_order is not None else -1

    async def _shift_right_from(self, session, department, column, start_index: int) -> None:
        query = sa_update(self.model).where(
            self.model.department == department,
            self.model.column == column,
            self.model.order >= start_index,
        ).values(order=self.model.order + 1)
        await session.execute(query)

    async def _close_gap(self, session, department, column, removed_index: int) -> None:
        query = sa_update(self.model).where(
            self.model.department == department,
            self.model.column == column,
            self.model.order > removed_index,
        ).values(order=self.model.order - 1)
        await session.execute(query)

    async def create(self, data: dict):
        data = self._normalize_payload(data)

        department = data["department"]
        column = data["column"]
        data.pop("order", None)

        async with self.session() as session:
            max_order = await self._get_max_order(session, department, column)
            values = {**data, "order": max_order + 1}
            result = await session.execute(
                sa_insert(self.model).values(**values).returning(self.model)
            )
            await session.commit()
            item = result.scalar_one()
            return item.to_dto()

    async def update(self, item_id: uuid.UUID, data: dict):
        data = self._normalize_payload(data)
        insert_pos = data.pop("insert", None)

        data.pop("order", None)

        async with self.session() as session:
            current_result = await session.execute(select(self.model).where(self.model.id == item_id))
            current_task = current_result.scalar_one_or_none()
            if current_task is None:
                from internal.core.exceptions import NotFoundError
                raise NotFoundError

            src_department = current_task.department
            src_column = current_task.column
            src_order = current_task.order

            tgt_department = data.get("department", src_department)
            tgt_column = data.get("column", src_column)

            if data:
                upd_res = await session.execute(
                    sa_update(self.model)
                    .where(self.model.id == item_id)
                    .values(**data)
                    .returning(self.model)
                )
                updated_task = upd_res.scalar_one()
            else:
                updated_task = current_task

            if insert_pos is None and (tgt_department == src_department and tgt_column == src_column):
                await session.commit()
                return updated_task.to_dto()

            if tgt_department != src_department or tgt_column != src_column:
                await self._close_gap(session, src_department, src_column, src_order)

            if insert_pos is None:
                max_order = await self._get_max_order(session, tgt_department, tgt_column)
                target_index = max_order + 1
            else:
                if isinstance(insert_pos, str) and insert_pos in ("start", "end"):
                    if insert_pos == "start":
                        target_index = 0
                    else:
                        max_order = await self._get_max_order(session, tgt_department, tgt_column)
                        target_index = max_order
                else:
                    anchor_uuid = insert_pos if isinstance(insert_pos, uuid.UUID) else uuid.UUID(str(insert_pos))
                    anchor_res = await session.execute(
                        select(self.model).where(self.model.id == anchor_uuid)
                    )
                    anchor_task = anchor_res.scalar_one_or_none()
                    if anchor_task is None:
                        from internal.core.exceptions import NotFoundError
                        raise NotFoundError

                    if anchor_task.department == tgt_department and anchor_task.column == tgt_column:
                        target_index = anchor_task.order + 1
                    else:
                        max_order = await self._get_max_order(session, tgt_department, tgt_column)
                        target_index = max_order + 1

            if tgt_department == src_department and tgt_column == src_column:
                if insert_pos is not None:
                    await self._close_gap(session, src_department, src_column, src_order)

            await self._shift_right_from(session, tgt_department, tgt_column, target_index)

            final_values = {"order": target_index}
            if tgt_department != src_department or tgt_column != src_column:
                final_values.update({"department": tgt_department, "column": tgt_column})

            await session.execute(
                sa_update(self.model).where(self.model.id == item_id).values(**final_values)
            )

            await session.commit()

            fin_res = await session.execute(select(self.model).where(self.model.id == item_id))
            return fin_res.scalar_one().to_dto()

    async def get_many(self, data: dict):
        return_in_order = data.pop('return_in_order', None)

        data = self._normalize_payload(data)
        query = select(self.model).filter_by(**data)
        if return_in_order:
            query = query.order_by('order')
        result = await self._execute_query(query)
        items = result.scalars().all()

        return [item.to_dto() for item in items]
