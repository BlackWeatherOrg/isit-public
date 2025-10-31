from internal.repositories.db.base import BaseSQLAlchemyRepository
from internal.repositories.db.models.machine import Machine


class MachineRepository(BaseSQLAlchemyRepository):
    model = Machine


