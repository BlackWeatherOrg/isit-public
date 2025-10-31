import os
from pathlib import Path
from typing import List, Optional
import re

import yaml
from pydantic import BaseModel


class AppConfig(BaseModel):
    DEBUG: bool = False
    AUTO_RELOAD: bool = False
    PORT: int = 8000
    HOST: str = "0.0.0.0"
    LOG_DIR: str = os.path.normpath(f'{os.path.dirname(__file__)}/../../logs')
    LOG_LEVEL: str = 'INFO'
    APP_URL_PREFIX: str = ''
    MASKS: dict = {
        'login': None,
        'password': None,
        'message': {'start': '50%'},
        'phone': {'start': 4, 'end': 2},
        'code': {'end': '50%'},
    }
    MASK_LENGTH: int = 8
    LLM_API_KEY: str = NotImplemented
    LLM_FOLDER_ID: str = NotImplemented
    LLM_API_GATEWAY_LINK: str = NotImplemented

class DatabaseConfig(BaseModel):
    POSTGRES_HOST: Optional[str] = None
    POSTGRES_PORT: int = 5432
    POSTGRES_DB: Optional[str] = None
    POSTGRES_USER: Optional[str] = None
    POSTGRES_PASSWORD: Optional[str] = None
    ASYNC_DRIVER: str = "postgresql+asyncpg"
    URL: Optional[str] = None

    def dsn(self) -> Optional[str]:
        if self.URL:
            return self.URL
        if all([self.POSTGRES_HOST, self.POSTGRES_DB, self.POSTGRES_USER, self.POSTGRES_PASSWORD]):
            return (
                f"{self.ASYNC_DRIVER}://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@"
                f"{self.POSTGRES_HOST}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"
            )
        return None


class CookiesConfig(BaseModel):
    NAME: str = "user-session"
    SECURE: bool = False
    SAMESITE: str = "lax"
    DOMAIN: Optional[str] = None
    HTTPONLY: bool = False


class CORSConfig(BaseModel):
    ORIGINS: List[str] = []
    DOMAIN: Optional[str] = None


class SecurityConfig(BaseModel):
    SECRET_KEY: str = "ASSZDFGjkhbnasdfASCDBJNKASD&$@LB@!NdsaKLB"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24


class Settings(BaseModel):
    app: AppConfig = AppConfig()
    database: DatabaseConfig = DatabaseConfig()
    cookies: CookiesConfig = CookiesConfig()
    cors: CORSConfig = CORSConfig()
    security: SecurityConfig = SecurityConfig()

    def build_subdomain_cors_regex(self) -> Optional[str]:
        if not self.cors.domain:
            return None
        escaped_domain = re.escape(self.cors.domain.lstrip("."))
        # Matches http(s)://<any-subdomain>.domain[:port]
        return rf"^https?://([a-z0-9-]+\.)*{escaped_domain}(?::\d+)?$"


def load_settings(path: str | Path | None = None) -> Settings:
    config_path = Path(path) if path else Path(__file__).with_name("local.yaml")
    if not config_path.exists():
        return Settings()

    with config_path.open("r", encoding="utf-8") as f:
        raw_config = yaml.safe_load(f) or {}

    return Settings(**raw_config)


settings = load_settings()

__all__ = ["Settings", "settings", "load_settings"]


