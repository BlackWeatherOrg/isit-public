from fastapi import APIRouter

from internal.api.v1.departments_and_positions import DEPARTMENTS_ROUTER, POSITIONS_ROUTER
from internal.api.v1.user import USER_ROUTER, AUTH_ROUTER
from internal.api.v1.machine import MACHINE_ROUTER
from internal.api.v1.llm import LLM_ROUTER
from internal.api.v1.dashboards import DASHBOARD_ROUTER
from internal.api.v1.material import MATERIAL_ROUTER, MATERIAL_REQUEST_ROUTER
from internal.api.v1.shift import SHIFT_ROUTER
from internal.api.v1.task import TASK_ROUTER

V1_ROUTER = APIRouter(prefix='/v1')

V1_ROUTER.include_router(USER_ROUTER)
V1_ROUTER.include_router(AUTH_ROUTER)
V1_ROUTER.include_router(DEPARTMENTS_ROUTER)
V1_ROUTER.include_router(POSITIONS_ROUTER)
V1_ROUTER.include_router(MACHINE_ROUTER)
V1_ROUTER.include_router(MATERIAL_ROUTER)
V1_ROUTER.include_router(MATERIAL_REQUEST_ROUTER)
V1_ROUTER.include_router(SHIFT_ROUTER)
V1_ROUTER.include_router(TASK_ROUTER)
V1_ROUTER.include_router(LLM_ROUTER)
V1_ROUTER.include_router(DASHBOARD_ROUTER)
