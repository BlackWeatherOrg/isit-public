from internal.api.v1.schemas.response.base import BaseResponse
from internal.dto.user import UserOut


class AuthResponse(BaseResponse):
    user: UserOut
    token: str
