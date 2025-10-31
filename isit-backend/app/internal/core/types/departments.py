from enum import Enum


class DepartmentsEnum(Enum):
    sales = 'Отдел продаж (B2B)'
    contracts = 'Отдел контрактов и договоров'
    marketing = 'Отдел маркетинга и аналитики рынка'
    supply_chain = 'Отдел по управлению цепочкой поставок'
    procurement = 'Отдел централизованных закупок'
    logistics = 'Отдел логистики и транспорта'
    warehouse = 'Отдел по управлению складами'
    labor_safety = 'Отдел охраны труда'
    industrial_safety = 'Отдел промышленной безопасности'
    environmental = 'Экологический отдел'
    system_support = 'Отдел сопровождения систем'
    development = 'Отдел разработки'
    information_security = 'Отдел информационной безопасности'
    data_administration = 'Отдел администрирования без данных'
    legal = 'Юридический отдел'
    legal_audit = 'Юридический аудиторский центр'
    budgeting = 'Отдел бюджетирования и планирования'
    financial_reporting = 'Отдел финансовой отчетности'
    treasury = 'Казначейство'
    recruitment = 'Отдел подбора и адаптации персонала'
    training = 'Отдел обучения и развития'
    hr_administration = 'Центр кадрового администрарования'
    mining_planning = 'Отдел планирования добыча'
    volume_control = 'Служба контроля объемов'
    repair_team = 'Ремонтная бригада'
    production_security = 'Служба безопасности производства'
    administration = 'Административный отдел'
    production_facilities = 'Производственные комплексы и цеха'
    technology_service = 'Технологическая служба и лаборатория качества'
    production_support = 'Служба обеспечения производства'

    @classmethod
    def values_list(cls) -> list[str]:
        return [e.value for e in cls]

    @classmethod
    def values_dict(cls) -> dict:
        res = {}
        for e in cls:
            res[e.name] = e.value
        return res
