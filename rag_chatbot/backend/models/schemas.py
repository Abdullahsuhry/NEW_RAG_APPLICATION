from pydantic import BaseModel
from typing import List

class UploadResponse(BaseModel):
    message: str
    chunks: int

class ChatRequest(BaseModel):
    question: str
    session_id: str

class ChatResponse(BaseModel):
    answer: str
    citations: List[str]
    similarity_scores: List[float]
    history: List[dict]

class ResetRequest(BaseModel):
    session_id: str

class EmbedRequest(BaseModel):
    text: str
