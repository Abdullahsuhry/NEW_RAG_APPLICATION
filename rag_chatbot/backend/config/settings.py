import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")
    CHROMA_DB_PATH = os.getenv("CHROMA_DB_PATH", "./vectorstore/chromadb")
    EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2")
    LLM_API_URL = os.getenv("LLM_API_URL", "https://api.openai.com/v1/chat/completions")
    LLM_API_KEY = os.getenv("LLM_API_KEY", "")
    MAX_CHUNK_SIZE = int(os.getenv("MAX_CHUNK_SIZE", 512))
    RATE_LIMIT = os.getenv("RATE_LIMIT", "10/minute")

settings = Settings()
