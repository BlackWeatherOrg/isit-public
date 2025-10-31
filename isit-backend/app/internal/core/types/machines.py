from enum import Enum


class MachineStatusEnum(Enum):
    available = 'Доступна'
    in_use = 'Используется'
    maintenance = 'На починке'
    broken = 'Сломана'
