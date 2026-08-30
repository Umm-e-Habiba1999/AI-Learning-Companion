import asyncio
import httpx
from app.core.config import settings
from app.services.http_client import get_http_client
from app.services.context_detector import (
    detect_class_level,
    detect_language,
    detect_brief_mode,
    build_system_prompt,
)


async def get_ai_response(
    message: str,
    conversation_history: list[dict] | None = None,
    class_level: str | None = None,
    language: str = "english",
    brief_mode: bool = False,
) -> str:
    system_prompt = build_system_prompt(
        class_level=class_level,
        language=language,
        brief_mode=brief_mode,
    )

    messages = [{"role": "system", "content": system_prompt}]

    if conversation_history:
        for msg in conversation_history:
            messages.append(msg)

    messages.append({"role": "user", "content": message})

    payload = {
        "model": settings.OPENROUTER_CHAT_MODEL,
        "messages": messages,
    }

    headers = {
        "Authorization": f"Bearer {settings.OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
    }

    client = get_http_client()
    try:
        response = await asyncio.wait_for(
            client.post(
                f"{settings.OPENROUTER_BASE_URL}/chat/completions",
                headers=headers,
                json=payload,
                timeout=30.0,
            ),
            timeout=30.0,
        )
    except asyncio.TimeoutError:
        raise Exception("The AI service took too long to respond. Please try again.")
    except httpx.ConnectError:
        raise Exception("Unable to connect to the AI service. Please check your network connection and try again.")
    except httpx.TimeoutException:
        raise Exception("The AI service took too long to respond. Please try again.")

    if response.status_code == 401:
        raise Exception("AI service authentication failed. Please contact support.")
    elif response.status_code == 402:
        raise Exception("AI service payment required. Please contact support.")
    elif response.status_code == 429:
        raise Exception("Too many requests to the AI service. Please wait a moment and try again.")
    elif response.status_code >= 500:
        raise Exception("The AI service is temporarily unavailable. Please try again later.")

    response.raise_for_status()
    data = response.json()
    return data["choices"][0]["message"]["content"]


def detect_context(message: str) -> dict:
    return {
        "class_level": detect_class_level(message),
        "language": detect_language(message),
        "brief_mode": detect_brief_mode(message),
    }
