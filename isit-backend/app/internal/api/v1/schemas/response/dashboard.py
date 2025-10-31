from internal.api.v1.schemas.response.base import BaseResponse


class DashboardResponseAll(BaseResponse):
    plan_vs_fact: dict
    plan_vs_fact_extracting: dict
    plan_vs_fact_processing: dict
    plan_vs_fact_corporate: dict
    top_deficit_positions: list
    material_requests_queue: dict
    deficit_amount: int
