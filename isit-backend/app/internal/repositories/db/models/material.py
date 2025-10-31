import uuid
from sqlalchemy.sql import text as sa_text

from datetime import datetime

from sqlalchemy import String, func, Enum, ForeignKey, Text, Integer, Float
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID

from internal.core.types.materials import UnitEnum, MaterialRequestStatusEnum
from internal.repositories.db.models import BaseOrm, User
from internal.dto.material import MaterialOut, MaterialRequestOut, MaterialWQOut


class Material(BaseOrm):
    __tablename__ = "materials"

    id: Mapped[uuid.UUID] = mapped_column(UUID, primary_key=True, server_default=sa_text('gen_random_uuid()'))

    name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    description: Mapped[str] = mapped_column(Text, nullable=True)
    unit: Mapped[UnitEnum] = mapped_column(Enum(UnitEnum), nullable=False)

    current_quantity: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    min_quantity: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    max_quantity: Mapped[int] = mapped_column(Integer, nullable=True)

    created_at: Mapped[datetime] = mapped_column(server_default=func.now(), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(server_default=func.now(), onupdate=func.now(), nullable=False)

    def to_dto(self) -> MaterialOut:
        return MaterialOut(
            id=self.id,
            name=self.name,
            description=self.description,
            unit=self.unit,
            current_quantity=self.current_quantity,
            min_quantity=self.min_quantity,
            max_quantity=self.max_quantity,
            created_at=self.created_at,
            updated_at=self.updated_at,
        )


class MaterialRequest(BaseOrm):
    __tablename__ = 'material_requests'

    id: Mapped[uuid.UUID] = mapped_column(UUID, primary_key=True, server_default=sa_text('gen_random_uuid()'))

    user_id: Mapped[uuid.UUID] = mapped_column(ForeignKey('public.users.id'))
    user: Mapped['User'] = relationship(
        foreign_keys=[user_id],
        lazy='selectin',
    )

    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=True)

    status: Mapped[MaterialRequestStatusEnum] = mapped_column(Enum(MaterialRequestStatusEnum), default=MaterialRequestStatusEnum.pending)

    required_date: Mapped[datetime] = mapped_column(nullable=False)
    delivery_date: Mapped[datetime] = mapped_column(nullable=True)

    material_associations: Mapped[list['MaterialsRequestsAssociation']] = relationship(
        'MaterialsRequestsAssociation',
        back_populates='request',
        lazy='selectin',
    )

    created_at: Mapped[datetime] = mapped_column(server_default=func.now(), nullable=False)
    updated_at: Mapped[datetime] = mapped_column(server_default=func.now(), onupdate=func.now(), nullable=False)

    def to_dto(self) -> MaterialRequestOut:
        materials_with_qty = []
        for assoc in self.material_associations:
            materials_with_qty.append(MaterialWQOut(
                **assoc.material.to_dto().model_dump(exclude_none=True),
                quantity=assoc.quantity
            ))

        return MaterialRequestOut(
            id=self.id,
            user=self.user.to_dto(),
            title=self.title,
            description=self.description,
            status=self.status,
            materials=materials_with_qty if self.material_associations else None,
            required_date=self.required_date,
            delivery_date=self.delivery_date,
            created_at=self.created_at,
            updated_at=self.updated_at
        )

class MaterialsRequestsAssociation(BaseOrm):
    __tablename__ = 'materials_requests_association'
    material_id: Mapped[uuid.UUID] = mapped_column(ForeignKey('public.materials.id'), primary_key=True)
    request_id: Mapped[uuid.UUID] = mapped_column(ForeignKey('public.material_requests.id'), primary_key=True)
    quantity: Mapped[float] = mapped_column(Float, default=1, nullable=False)

    material: Mapped['Material'] = relationship(lazy='selectin')
    request: Mapped['MaterialRequest'] = relationship(back_populates='material_associations')
