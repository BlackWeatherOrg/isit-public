from fastapi import Depends, HTTPException, Security, status
from fastapi.security import APIKeyCookie, OAuth2PasswordBearer

from internal.core.auth import decode_token
from internal.dependencies.user import UserRepositoryDependency, user_service_dep
from internal.dto.user import GetUserDTO, UserOut
from internal.services.auth import AuthService
from internal.services.user import UserService


cookie_security = APIKeyCookie(name="user-session", auto_error=False, scheme_name="SessionCookie")
auth_header_security = OAuth2PasswordBearer(tokenUrl='token', auto_error=False)


def auth_service_dep(repo: UserRepositoryDependency):
    return AuthService(repo=repo)


async def get_current_user_dep(
    user_session: str | None = Security(cookie_security),
    user_token: str | None = Security(auth_header_security),
    service: UserService = Depends(user_service_dep),
) -> UserOut:
    if not user_session and not user_token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")

    if user_session:
        jwt_token = user_session
    else:
        jwt_token = user_token
    try:
        payload = decode_token(jwt_token)
        user_id = payload.get("sub")
    except Exception:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

    user = await service.get_one(GetUserDTO(id=user_id))
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    return user
