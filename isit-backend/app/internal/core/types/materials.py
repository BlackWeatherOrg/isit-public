from enum import Enum


class UnitEnum(Enum):
    AMP = 'амп'
    BOB = 'боб'
    BUT = 'бут'
    DKL = 'дкл'
    IZD = 'изд'
    KG = 'кг'
    KOMPL = 'компл'
    L = 'л'
    LIST = 'лист'
    M = 'м'
    M2 = 'м2'
    M3 = 'м3'
    ML = 'мл'
    NABOR = 'набор'
    PARA = 'пара'
    POGM = 'пог.м'
    RUL = 'рул'
    T = 'т'
    UPAC = 'упак'
    FLAC = 'флак'
    SHT = 'шт'
    YASH = 'ящ'

    @classmethod
    def values_list(cls) -> list[str]:
        return [e.value for e in cls]

    @classmethod
    def values_dict(cls) -> dict:
        res = {}
        for e in cls:
            res[e.name] = e.value
        return res


class MaterialRequestStatusEnum(Enum):
    pending = 'На подтверждении'
    rejected = 'Отвергнуто'
    assembly = 'В процессе сборки'
    otw = 'В пути'
    shipped = 'Отгружено'
    completed = 'Доставлено'
