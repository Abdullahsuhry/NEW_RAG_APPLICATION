from fastapi import APIRouter, HTTPException
from services.session_manager import reset_session
from utils.logger import logger
from models.schemas import ResetRequest

router = APIRouter()

@router.post("/reset")
async def reset(payload: ResetRequest):
    try:
        reset_session(payload.session_id)
        logger.info(f"Session reset: {payload.session_id}")
        return {"message": "Session reset"}
    except Exception as e:
        logger.error(f"Reset error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
