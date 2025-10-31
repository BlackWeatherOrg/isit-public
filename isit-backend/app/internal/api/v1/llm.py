from typing import Any

import aiohttp
from fastapi import APIRouter, HTTPException, Depends

from config.settings import settings
from internal.dependencies.auth import get_current_user_dep
from internal.dto.llm import LLMModelDTO
from internal.dto.user import UserOut

LLM_ROUTER = APIRouter(prefix="/llm", tags=["llm"])


@LLM_ROUTER.post("/generate")
async def complete_text(
        data: LLMModelDTO,
        user: UserOut = Depends(get_current_user_dep)
) -> Any:
    request_body = {
        "modelUri": f"gpt://{settings.app.LLM_FOLDER_ID}/{data.model}",
        "completionOptions": {
            "stream": False,
            "maxTokens": 500,
            "temperature": 0.3,
        },
        "messages": [
            {"role": "system", "text": data.system},
            {"role": "user", "text": data.prompt},
        ],
    }

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Api-Key {settings.app.LLM_API_KEY}",
        "x-folder-id": settings.app.LLM_FOLDER_ID,
    }

    async with aiohttp.ClientSession() as session:
        async with session.post(settings.app.LLM_API_GATEWAY_LINK, json=request_body, headers=headers) as resp:
            content_type = resp.headers.get("Content-Type", "")
            if resp.status >= 400:
                try:
                    error_payload = await resp.json()
                except Exception:
                    error_text = await resp.text()
                    error_payload = {"error": error_text}
                raise HTTPException(status_code=resp.status, detail=error_payload)

            if "application/json" in content_type:
                return await resp.json()

            return {"result": await resp.text()}

