from fastapi import APIRouter, HTTPException
from services.chroma_service import embed_text
from utils.logger import logger
from models.schemas import EmbedRequest

router = APIRouter()

@router.post("/embed")
async def embed(payload: EmbedRequest):
    try:
        embedding = embed_text(payload.text)
        logger.info("Embedding generated")
        return {"embedding": embedding.tolist()}
    except Exception as e:
        logger.error(f"Embed error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
