from enum import Enum


class UserRoleEnum(Enum):
    user = 'User'
    employee = 'Employee'
    boss = 'Boss'
    admin = 'Admin'