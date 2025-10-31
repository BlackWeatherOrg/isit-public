from enum import Enum


class PositionsEnum(Enum):
    geologist = 'Геолог'
    mine_worker = 'Рабочий по рудникам'
    process_engineer = 'Инженер-технология'
    storekeeper = 'Кладовщик'
    material_handler = 'Сотрудник по приемке/выдаче материалов'
    mechanic = 'Механик'
    electrician = 'Электрик'
    accountant = 'Бухгалтер'
    economist = 'Экономист'
    timekeeper = 'Табельщик'
    hr_specialist = 'Специалист по кадрам'
    workshop_manager = 'Начальник цехов'
    shift_master = 'Мастер смен'
    workshop_worker = 'Рабочий цеха'
    technologist = 'Инженер-технолог'
    chemist = 'Химик'
    lab_assistant = 'Лаборант'
    general_director = 'Генеральный директор'
    ecology_safety_ot_director = 'Директор по экологии, безопасности и ОТ'
    ecologist = 'Эколог'
    occupational_safety_specialist = 'Специалист по охране труда'
    industrial_safety_specialist = 'Специалист по производственной безопасности'
    financial_director = 'Финансовый директор'
    treasurer = 'Казначей'
    it_director = 'Директор по ИТ'
    system_administrator = 'Системный администратор'
    developer = 'Разработчик'
    analyst = 'Аналитик'
    database_administrator = 'Администратор БД'
    cybersecurity_specialist = 'Специалист кибербезопасности'
    supply_chain_director = 'Директор по управлению цепочкой поставок'
    manager = 'Менеджер'
    procurement_specialist = 'Закупщик'
    logistics_specialist = 'Логист'
    warehouse_manager = 'Менеджер склада'
    sales_manager = 'Менеджер по продажам'
    marketing_specialist = 'Маркетолог'
    chief_legal_officer = 'Главный юрист'
    lawyer = 'Юрист'
    internal_auditor = 'Внутренний аудитор'
    hr_director = 'HR-директор'
    recruiter = 'Рекрутер'
    methodologist = 'Методист'
    mine_director = 'Директор рудника'
    mining_engineer = 'Горный инженер'
    driller = 'Бурильщик'
    worker = 'Рабочий'
    mining_dispatcher = 'Диспетчер добычи'
    foreman = 'Бригадир'
    service_head = 'Руководитель службы'
    maintenance_engineer = 'Инженер по ремонту'
    workshop_head = 'Начальник цеха'
    chief_technologist = 'Главный технолог'

    @classmethod
    def values_list(cls) -> list:
        return [e.value for e in cls]

    @classmethod
    def values_dict(cls) -> dict:
        res = {}
        for e in cls:
            res[e.name] = e.value
        return res
