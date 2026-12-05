from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    gemini_api_key: str = ""
    gemini_model: str = "gemini-3.1-flash-lite"
    mongodb_uri: str = ""
    mongodb_db_name: str = "internmatch_ai"
    jwt_secret: str = "changeme"
    jwt_algorithm: str = "HS256"
    jwt_access_token_expire_minutes: int = 1440
    apify_api_token: Optional[str] = None
    frontend_url: str = "http://localhost:5173"
    debug: bool = True


settings = Settings()
