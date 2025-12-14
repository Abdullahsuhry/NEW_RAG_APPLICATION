import chromadb
import uuid
from sentence_transformers import SentenceTransformer
from config.settings import settings

client = chromadb.PersistentClient(path=settings.CHROMA_DB_PATH)
collection = client.get_or_create_collection("docs")
embedder = SentenceTransformer(settings.EMBEDDING_MODEL)


def store_chunks(chunks):
    """
    Store chunks for the *current* upload.
    To keep behavior simple for a single-user app, we clear any previous
    vectors so that chat always reflects the latest uploaded PDF/text.
    """
    # Remove all existing documents so the new upload fully replaces them.
    # Chroma requires a non-empty "where" filter; all our docs use source="uploaded_doc".
    try:
        collection.delete(where={"source": {"$ne": ""}})
    except Exception:
        # If delete fails for some reason, continue; new chunks will still be added.
        pass

    for idx, chunk in enumerate(chunks):
        embedding = embedder.encode(chunk["text"])
        # Use UUID to ensure unique IDs across multiple uploads
        chunk_id = str(uuid.uuid4())
        collection.add(
            ids=[chunk_id],
            embeddings=[embedding.tolist()],
            documents=[chunk["text"]],
            metadatas=[{"source": chunk["source"], "chunk_id": idx}],
        )

def retrieve_chunks(query):
    embedding = embedder.encode(query)
    results = collection.query(
        query_embeddings=[embedding.tolist()],
        n_results=10
    )
    docs = results["documents"][0] if isinstance(results["documents"], list) and len(results["documents"]) > 0 else []
    distances = results["distances"][0] if isinstance(results["distances"], list) and len(results["distances"]) > 0 else []
    metas = results["metadatas"][0] if isinstance(results["metadatas"], list) and len(results["metadatas"]) > 0 else []

    # Convert distances to similarity scores (1 - normalized distance)
    # ChromaDB uses cosine distance (0 = identical, 2 = opposite)
    # Convert to similarity: similarity = 1 - (distance / 2)
    return [
        {"text": doc, "score": max(0, 1 - (distance / 2)), "source": meta.get("source", "")}
        for doc, distance, meta in zip(docs, distances, metas)
    ]

def embed_text(text):
    return embedder.encode(text)
