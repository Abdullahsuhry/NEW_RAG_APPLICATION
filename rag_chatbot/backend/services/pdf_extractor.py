import PyPDF2
import aiofiles
import tempfile
import os
from pdfminer.high_level import extract_text as pdfminer_extract_text
from utils.logger import logger

async def extract_text_from_pdf(file):
    # Read file content
    content = await file.read()
    
    # Create temporary file
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        tmp.write(content)
        tmp_path = tmp.name
    
    try:
        # Try PyPDF2 first
        text = ""
        try:
            with open(tmp_path, "rb") as f:
                reader = PyPDF2.PdfReader(f)
                for page in reader.pages:
                    text += page.extract_text() or ""
        except Exception as e:
            logger.error(f"PyPDF2 extraction failed: {e}")
        
        # If PyPDF2 fails or returns empty, try pdfminer.six
        if not text.strip():
            try:
                text = pdfminer_extract_text(tmp_path)
                logger.info("Used pdfminer.six for extraction.")
            except Exception as e:
                logger.error(f"pdfminer.six extraction failed: {e}")
        
        logger.info(f"Extracted text length: {len(text)}")
        return text
    finally:
        # Clean up temporary file
        if os.path.exists(tmp_path):
            os.unlink(tmp_path)
