import shelve

def save_history(session_id, question, answer, context):
    with shelve.open("session_history.db") as db:
        if session_id not in db:
            db[session_id] = []
        db[session_id].append({
            "question": question,
            "answer": answer,
            "citations": [c["source"] for c in context]
        })

def get_history(session_id):
    with shelve.open("session_history.db") as db:
        return db.get(session_id, [])

def reset_session(session_id):
    with shelve.open("session_history.db") as db:
        if session_id in db:
            del db[session_id]
