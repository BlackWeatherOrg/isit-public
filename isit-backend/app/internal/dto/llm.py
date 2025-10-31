from pydantic import BaseModel


class LLMModelDTO(BaseModel):
    prompt: str
    system: str
    model: str = "yandexgpt-lite"
