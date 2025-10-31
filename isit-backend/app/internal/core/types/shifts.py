from enum import Enum


class DaysEnum(Enum):
    MONDAY = 'Пн'
    TUESDAY = 'Вт'
    WEDNESDAY = 'Ср'
    THURSDAY = 'Чт'
    FRIDAY = 'Пт'

    @classmethod
    def values_list(cls) -> list[str]:
        return [e.value for e in cls]

    @classmethod
    def values_dict(cls) -> dict:
        res = {}
        for e in cls:
            res[e.name] = e.value
        return res


class ShiftTypeEnum(Enum):
    EXTRACTIVE = 'Добывающая'
    PROCESSING = 'Перерабатывающая'
    CORPORATE = 'Корпоративная'
    DUTY = 'Дежурная'
