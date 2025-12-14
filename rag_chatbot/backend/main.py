from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from loguru import logger
from slowapi import Limiter
from slowapi.util import get_remote_address
from config.settings import settings

app = FastAPI(title="RAG Chatbot API", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rate limiter
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

# Routers
from routers.upload import router as upload_router
from routers.chat import router as chat_router
from routers.embed import router as embed_router
from routers.admin import router as admin_router

# IMPORTANT: upload route becomes /api/upload
app.include_router(upload_router, prefix="/api")
app.include_router(chat_router, prefix="/api")
app.include_router(embed_router, prefix="/api")
app.include_router(admin_router, prefix="/api")

# Logging
logger.add("logs/app.log", rotation="1 week", level="INFO")

# Health check endpoint
@app.get("/health")
def health():
    return {"status": "ok"}
