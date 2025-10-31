import uuid
from typing import Annotated

from fastapi import APIRouter, Depends, Response
from config.settings import settings
from internal.api.v1.schemas.response.auth import AuthResponse

from internal.api.v1.schemas.response.base import BaseResponse
from internal.core.exceptions import PermissionViolationException
from internal.core.types.user import UserRoleEnum
from internal.dependencies.auth import get_current_user_dep, auth_service_dep
from internal.dependencies.shift import shift_service_dep
from internal.dependencies.user import user_service_dep
from internal.dto.shift import ShiftOut, GetShiftDTO
from internal.dto.user import UserOut, RegisterUserDTO, LoginUserDTO, GetUserDTO, UpdateUserDTO, DeleteUserDTO, \
    UpdateSelfUserDTO, SetUserRoleDTO, ChangePasswordDTO, SingleUserOut
from internal.services.auth import AuthService
from internal.services.shift import ShiftService
from internal.services.user import UserService

AUTH_ROUTER = APIRouter(prefix="/auth", tags=["auth"])
USER_ROUTER = APIRouter(prefix="/users", tags=["users"])


@AUTH_ROUTER.post("/register", response_model=AuthResponse)
async def register(
        request_data: RegisterUserDTO,
        response: Response,
        service: AuthService = Depends(auth_service_dep)
):
    user, token = await service.register(request_data)
    response.set_cookie(
        key=settings.cookies.NAME,
        value=token,
        httponly=settings.cookies.HTTPONLY,
        samesite=settings.cookies.SAMESITE,
        domain=settings.cookies.DOMAIN,
        secure=settings.cookies.SECURE,
    )
    return AuthResponse(
        status_code=200,
        message='cookie set',
        user=user,
        token=token
    )


@AUTH_ROUTER.post("/login", response_model=AuthResponse)
async def login(
        request_data: LoginUserDTO,
        response: Response,
        service: AuthService = Depends(auth_service_dep)
):
    user, token = await service.login(request_data)

    response.set_cookie(
        key=settings.cookies.NAME,
        value=token,
        httponly=settings.cookies.HTTPONLY,
        samesite=settings.cookies.SAMESITE,
        domain=settings.cookies.DOMAIN,
        secure=settings.cookies.SECURE,
    )
    return AuthResponse(
        status_code=200,
        message='cookie set',
        user=user,
        token=token
    )


@AUTH_ROUTER.patch("/change_password", response_model=BaseResponse)
async def change_password(
        request_data: ChangePasswordDTO,
        service: AuthService = Depends(auth_service_dep),
        user: UserOut = Depends(get_current_user_dep)
):
    await service.change_password(user, request_data)

    return BaseResponse(
        status_code=200,
        message='password has changed'
    )


@USER_ROUTER.get("/me", response_model=SingleUserOut|UserOut)
async def me(
        current_user: UserOut = Depends(get_current_user_dep),
        shift_service: ShiftService = Depends(shift_service_dep),
        user_service: UserService = Depends(user_service_dep),
        add_shifts: bool = True
):
    if add_shifts:
        dep_shifts = None
        if current_user.role == UserRoleEnum.boss:
            users = await user_service.get_many(GetUserDTO(department=current_user.department))
            dep_shifts = await shift_service.get_many(GetShiftDTO(), executor_ids=[i.id for i in users])

        shifts = await shift_service.get_many(GetShiftDTO(), executor_ids=[current_user.id])

        return SingleUserOut(
            **current_user.model_dump(exclude_none=True),
            shifts=shifts,
            department_shifts=dep_shifts
        )
    else:
        return current_user


@USER_ROUTER.get('/my_shifts', response_model=list[ShiftOut])
async def get_my_shifts(
        current_user: UserOut = Depends(get_current_user_dep),
        shift_service: ShiftService = Depends(shift_service_dep)
):
    return await shift_service.get_many(GetShiftDTO(), executor_ids=[current_user.id])


@USER_ROUTER.get('/my_employee_shifts', response_model=list[ShiftOut], description='Ручка для босса, выводит смены работников отдела')
async def get_my_employee_shifts(
        current_user: UserOut = Depends(get_current_user_dep),
        shift_service: ShiftService = Depends(shift_service_dep),
        user_service: UserService = Depends(user_service_dep)
):
    if not current_user.role == UserRoleEnum.boss:
        raise PermissionViolationException
    users = await user_service.get_many(GetUserDTO(department=current_user.department))
    return await shift_service.get_many(GetShiftDTO(), executor_ids=[i.id for i in users])


@USER_ROUTER.get("/get_one", response_model=SingleUserOut)
async def get_one_user(
        request_data: Annotated[GetUserDTO, Depends(GetUserDTO)],
        user_service: UserService = Depends(user_service_dep),
        shift_service: ShiftService = Depends(shift_service_dep)
):
    user = await user_service.get_one(request_data)
    shifts = await shift_service.get_many(GetShiftDTO(), executor_ids=[user.id])

    return SingleUserOut(
        **user.model_dump(exclude_none=True),
        shifts=shifts
    )



@USER_ROUTER.get("/get_many", response_model=list[UserOut])
async def get_many_users(
        request_data: Annotated[GetUserDTO, Depends(GetUserDTO)],
        service: UserService = Depends(user_service_dep)
):
    return await service.get_many(request_data)


@USER_ROUTER.patch("/update", response_model=UserOut, description='Only admin or boss can use this route')
async def update_user(
        user_id: uuid.UUID,
        request_data: UpdateUserDTO,
        service: UserService = Depends(user_service_dep),
        current_user: UserOut = Depends(get_current_user_dep)
):
    if current_user.role == UserRoleEnum.admin:
        return await service.update_user(user_id, request_data)

    user_to_update = await service.get_one(GetUserDTO(id=user_id))
    if current_user.role == UserRoleEnum.boss and current_user.department == user_to_update.department:
        return await service.update_user(user_id, request_data)

    raise PermissionViolationException


@USER_ROUTER.patch("/update_self", response_model=UserOut)
async def update_self(
        request_data: UpdateSelfUserDTO,
        service: UserService = Depends(user_service_dep),
        current_user: UserOut = Depends(get_current_user_dep)
):
    return await service.update_user(current_user.id, request_data)


@USER_ROUTER.delete("/delete_self", response_model=BaseResponse)
async def delete_user(
        response: Response,
        current_user: UserOut = Depends(get_current_user_dep),
        service: UserService = Depends(user_service_dep)
):
    await service.delete_user(current_user.id)
    response.delete_cookie(
        key="user-session",
        httponly=True,
        samesite="lax",
    )
    return BaseResponse(
        message='User deleted successfully',
        status_code=204
    )


@USER_ROUTER.patch(
    "/set_role",
    response_model=UserOut,
    description='Only admin can use this route. Setting role to User is basically same as removing any role from user'
)
async def set_role(
        request_data: SetUserRoleDTO,
        current_user: UserOut = Depends(get_current_user_dep),
        service: UserService = Depends(user_service_dep)
):
    if current_user.role == UserRoleEnum.admin:
        user = await service.update_role(request_data.user_id, request_data.new_role)
    else:
        raise PermissionViolationException
    return user


@USER_ROUTER.patch(
    "/get_employees",
    response_model=list[UserOut],
    description='Get employees of a boss. Employees from the same department are returned excluding the boss himself'
)
async def get_employees(
        current_user: UserOut = Depends(get_current_user_dep),
        service: UserService = Depends(user_service_dep)
):
    if current_user.role == UserRoleEnum.boss:
        user = await service.get_many(GetUserDTO(department=current_user.department, role=UserRoleEnum.employee))
    else:
        raise PermissionViolationException
    return user
