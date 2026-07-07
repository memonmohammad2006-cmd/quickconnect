from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from backend.app.api.health import router as health_router
from backend.app.core.config import CORS_ORIGINS

app = FastAPI(title='QuickConnect Backend', version='1.0.0')

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

app.include_router(health_router)


@app.get('/')
def root() -> JSONResponse:
    return JSONResponse({'message': 'QuickConnect Python backend is running'})


@app.get('/health')
def simple_health() -> JSONResponse:
    return JSONResponse({'status': 'ok'})
