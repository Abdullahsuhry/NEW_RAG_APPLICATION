from prometheus_client import Counter

rag_requests = Counter("rag_requests_total", "Total RAG requests")
