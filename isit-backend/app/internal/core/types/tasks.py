from enum import Enum


class TaskEnum(Enum):
    low = 'Низкий'
    medium = 'Средний'
    high = 'Высокий'
    critical = 'Критический'


class ColumnTypeEnum(Enum):
    backlog = 'Запланировано'
    in_progress = 'В работе'
    review = 'На проверке'
    done = 'Готово'
