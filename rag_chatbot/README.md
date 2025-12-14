# RAG Chatbot Project

## Overview
A Retrieval Augmented Generation (RAG) chatbot for answering questions from uploaded documents (PDF/text) with citations using FastAPI backend, React frontend, and ChromaDB vector store.

---

## Architecture Diagram
![Architecture](docs/diagrams/rag_architecture.png)

---

## Folder Structure
```
rag_chatbot/
  backend/
  frontend/
  vectorstore/
  docs/
  tests/
  Dockerfile
  README.md
```

---

## Local Development
### Backend
1. `cd backend`
2. `python -m venv venv && venv\Scripts\activate`
3. `pip install -r requirements.txt`
4. `uvicorn main:app --reload`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm start`

---

## Docker Deployment
1. `docker build -t rag-chatbot .`
2. `docker run -p 8000:8000 rag-chatbot`

---

## Cloud Deployment
- Railway/Render/AWS: Use Dockerfile and set environment variables as needed.

---

## Features
- PDF/Text upload
- RAG pipeline (chunking, embedding, retrieval, reranking)
- Citations and similarity scores
- Session memory and history
- Rate limiting
- Logging and metrics
- Automated tests

---

## Environment Variables
See `backend/config/env.example` for required variables.

---

## Tests
- Backend: `pytest backend/tests/`
- Frontend: `npm test`

---

## Contact
For issues, open a GitHub issue or contact the maintainer.
