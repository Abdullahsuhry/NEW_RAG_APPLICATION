import httpx
from config.settings import settings
from utils.logger import logger


async def generate_answer(prompt):
    """
    Call Groq's chat completion API and return the model's answer text.
    Any errors are caught and converted into a safe string so the API
    does not crash with HTTP 500.
    """
    # Validate API key early to avoid confusing header errors
    if not settings.LLM_API_KEY:
        logger.error("LLM_API_KEY is not set in environment/.env")
        return "LLM API key is not configured on the server. Please set LLM_API_KEY in the backend .env file."

    headers = {
        "Authorization": f"Bearer {settings.LLM_API_KEY}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": "meta-llama/llama-4-scout-17b-16e-instruct",  # Groq Llama-4 Scout model
        "messages": [{"role": "user", "content": prompt}],
        "stream": False,
    }
    url = "https://api.groq.com/openai/v1/chat/completions"

    try:
        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.post(url, json=payload, headers=headers)
            # Don't raise for non-200; return error details to the user instead
            data = response.json()
            logger.info(f"Groq API response: {data}")
    except Exception as exc:
        logger.error(f"Error calling Groq API: {exc}")
        return f"Error calling LLM API: {exc}"

    # Extract answer from Groq response if possible
    if isinstance(data, dict) and "choices" in data and data.get("choices"):
        first_choice = data["choices"][0]
        message = first_choice.get("message", {})
        content = message.get("content")
        if content:
            return content

    # Fall back to returning a readable representation of the response
    return f"No answer returned from Groq API. Response: {data}"
