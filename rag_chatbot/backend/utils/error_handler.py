from fastapi.responses import JSONResponse

def handle_error(exc):
    return JSONResponse(status_code=500, content={"detail": str(exc)})
