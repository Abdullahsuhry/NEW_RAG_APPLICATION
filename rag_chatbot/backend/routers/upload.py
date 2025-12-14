from fastapi import APIRouter, UploadFile, File, HTTPException
from services.pdf_extractor import extract_text_from_pdf
from services.chunker import smart_chunk_text
from services.chroma_service import store_chunks
from utils.logger import logger

router = APIRouter()

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    try:
        if file.content_type == "application/pdf":
            text = await extract_text_from_pdf(file)
        elif file.content_type.startswith("text/"):
            text = (await file.read()).decode("utf-8")
        else:
            raise HTTPException(status_code=415, detail="Unsupported file type")
        chunks = smart_chunk_text(text)
        store_chunks(chunks)
        logger.info(f"Uploaded and processed file: {file.filename}")
        return {"message": "File processed", "chunks": len(chunks)}
    except Exception as e:
        logger.error(f"Upload error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
