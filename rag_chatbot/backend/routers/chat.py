from fastapi import APIRouter, Request, HTTPException
from services.rag_pipeline import rag_chat
from utils.logger import logger
from slowapi.util import get_remote_address
from slowapi import Limiter
from models.schemas import ChatRequest

router = APIRouter()
limiter = Limiter(key_func=get_remote_address)

@router.post("/chat")
@limiter.limit("5/minute")
async def chat(request: Request, payload: ChatRequest):
    try:
        response = await rag_chat(payload.question, payload.session_id)
        logger.info(f"Chat: {payload.question} | Session: {payload.session_id}")
        return response
    except Exception as e:
        logger.error(f"Chat error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
