from services.chunker import smart_chunk_text
from services.chroma_service import retrieve_chunks
from services.llm_service import generate_answer
from services.session_manager import save_history, get_history

async def rag_chat(question, session_id):
    retrieved = retrieve_chunks(question)
    context = compress_context(retrieved)
    if not context:
        return {
            "answer": "No relevant content found in your uploaded document. Please check your file or try another question.",
            "citations": [],
            "similarity_scores": [],
            "history": get_history(session_id)
        }
    prompt = build_prompt(question, context)
    answer = await generate_answer(prompt)
    save_history(session_id, question, answer, context)
    return {
        "answer": answer,
        "citations": [c["source"] for c in context],
        "similarity_scores": [c["score"] for c in context],
        "history": get_history(session_id)
    }

def compress_context(chunks):
    return sorted(chunks, key=lambda x: x["score"], reverse=True)[:5]

def build_prompt(question, context):
    context_text = "\n\n".join([f"[{c['source']}] {c['text']}" for c in context])
    return f"Answer the question using the following context:\n{context_text}\n\nQuestion: {question}\nCite sources."
