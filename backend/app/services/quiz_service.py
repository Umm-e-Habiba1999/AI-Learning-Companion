import asyncio
import httpx
import json
import re
from app.core.config import settings
from app.services.http_client import get_http_client


async def get_quiz_for_concept(concept: str, class_level: str | None = None) -> dict:
    class_instruction = ""
    if class_level:
        simple_levels = {"class_1", "class_2", "class_3", "class_4", "beginner"}
        if class_level in simple_levels:
            class_instruction = f" Write the question at a very simple level suitable for {class_level.replace('_', ' ').replace('class ', 'Class ')}."
        else:
            class_instruction = f" Write the question at a moderate level suitable for {class_level.replace('_', ' ').replace('class ', 'Class ')}."

    prompt = (
        f"Create a multiple-choice quiz question about {concept}.{class_instruction} "
        f"Return the result as a JSON object with the following structure: "
        f'{{"question": "string", "options": ["option A", "option B", "option C", "option D"], '
        f'"correct_answer": "option A", "explanation": "string"}}. '
        f"Make sure exactly one option is correct."
    )

    payload = {
        "model": settings.OPENROUTER_MODEL,
        "messages": [{"role": "user", "content": prompt}],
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

    content = data["choices"][0]["message"]["content"]

    match = re.search(r'\{.*\}', content, re.DOTALL)
    if match:
        quiz_data = json.loads(match.group())
        return quiz_data
    return {
        "question": "Default question",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correct_answer": "Option A",
        "explanation": "Default explanation"
    }
