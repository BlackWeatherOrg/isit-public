import uuid

from sqlalchemy import select, insert, update, delete
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import selectinload
from sqlalchemy import text as sa_text

from internal.core.exceptions import AlreadyExistException, NotFoundError, StatusCompletedException
from internal.repositories.db.base import BaseSQLAlchemyRepository
from internal.repositories.db.models.material import Material, MaterialRequest, MaterialsRequestsAssociation
from internal.core.types.materials import MaterialRequestStatusEnum


class MaterialRepository(BaseSQLAlchemyRepository):
    model = Material

    async def get_deficit_top(self, limit: int = 10) -> list[dict]:
        query = (
            select(self.model)
            .where(self.model.current_quantity < self.model.min_quantity)
            .order_by((self.model.min_quantity - self.model.current_quantity).desc())
            .limit(limit)
        )
        result = await self._execute_query(query)
        items = result.scalars().all()
        return [item.to_dto() for item in items]

    async def get_deficit_amount(self) -> int:
        query = (
            select(self.model)
            .where(self.model.current_quantity < self.model.min_quantity)
            .order_by((self.model.min_quantity - self.model.current_quantity).desc())
        )
        result = await self._execute_query(query)
        items = result.scalars().all()
        return len(items)

class MaterialRequestRepository(BaseSQLAlchemyRepository):
    model = MaterialRequest
    material_requests_model = MaterialsRequestsAssociation

    async def create(self, data: dict):
        data = self._normalize_payload(data)
        material_ids = data.pop('material_ids', None)

        query = insert(self.model).values(**data).returning(self.model)

        try:
            result = await self._execute_query(query, commit=True)
        except IntegrityError:
            raise AlreadyExistException
        item = result.scalar_one()

        if material_ids:
            query = insert(self.material_requests_model).values([
                {'request_id': item.id, 'material_id': material_id, 'quantity': quantity}
                for material_id, quantity in material_ids.items()
            ])
            await self._execute_query(query, commit=True)

        query = (
            select(self.model)
            .where(self.model.id == item.id)
            .options(
                selectinload(self.model.user)
            )
        )
        result = await self._execute_query(query)
        item = result.scalar_one()

        return item.to_dto()

    async def update(self, item_id: uuid.UUID, data: dict):
        update_data = {k: v for k, v in data.items() if v is not None}
        update_data = self._normalize_payload(update_data)

        material_ids = update_data.pop('material_ids', None)

        data = await self.get_one({'id': item_id})
        if 'status' in update_data.keys() and data.status == MaterialRequestStatusEnum.completed:
            raise StatusCompletedException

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

        if material_ids is not None:
            delete_query = delete(self.material_requests_model).where(
                self.material_requests_model.request_id == item_id
            )
            await self._execute_query(delete_query, commit=True)

            if material_ids:
                insert_query = insert(self.material_requests_model).values([
                    {'request_id': item.id, 'material_id': material_id, 'quantity': quantity}
                    for material_id, quantity in material_ids.items()
                ])
                await self._execute_query(insert_query, commit=True)

        query = (
            select(self.model)
            .where(self.model.id == item_id)
            .options(
                selectinload(self.model.material_associations),
            )
        )
        result = await self._execute_query(query)
        updated_item = result.scalar_one()

        return updated_item.to_dto()

    async def get_many(self, data: dict):
        data = self._normalize_payload(data)
        material_ids = data.pop('material_ids', [])

        query = select(self.model).filter_by(**data)
        if material_ids:
            query = (
                query.join(self.model.material_associations)
                .filter(Material.id.in_(material_ids))
            )

        result = await self._execute_query(query)
        items = result.scalars().all()

        return [item.to_dto() for item in items]

    async def get_queue(self) -> dict:
        sql = sa_text(
            """
            select status, count(*)
            from public.material_requests
            where (status = 'completed' or status = 'rejected') or (required_date >= now())
            group by status
            """
        )

        async with self.session() as session:
            result = await session.execute(sql)
            rows = result.mappings().all()

        return {
            row['status']: row['count']
            for row in rows
        }

    async def get_overdue(self) -> dict:
        sql = sa_text(
            """
            select status, count(*)
            from public.material_requests
            where (status != 'completed' and status != 'rejected') and (required_date < now())
            group by status
            """
        )

        async with self.session() as session:
            result = await session.execute(sql)
            rows = result.mappings().all()

        return {
            row['status']: row['count']
            for row in rows
        }

    async def get_reqs_amount(self) -> int:
        sql = sa_text(
            """
            select count(*)
            from public.material_requests
            """
        )

        async with self.session() as session:
            result = await session.execute(sql)
            row = result.mappings().one()

        return row['count']
