import re
from config.settings import settings

def smart_chunk_text(text):
    paragraphs = re.split(r"\n{2,}", text)
    chunks = []
    for para in paragraphs:
        sentences = re.split(r"(?<=[.!?]) +", para)
        chunk = ""
        for sent in sentences:
            if len(chunk) + len(sent) < settings.MAX_CHUNK_SIZE:
                chunk += sent + " "
            else:
                chunks.append({"text": chunk.strip(), "source": "uploaded_doc"})
                chunk = sent + " "
        if chunk:
            chunks.append({"text": chunk.strip(), "source": "uploaded_doc"})
    return chunks
