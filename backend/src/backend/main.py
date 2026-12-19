import uvicorn
from fastapi import FastAPI

from backend.api.middleware.error_handler import register_error_handlers
from backend.api.v1.router import api_router
from backend.core.config import get_settings
from backend.core.logging import setup_logging


def create_app() -> FastAPI:
    settings = get_settings()
    setup_logging(settings.log_level)

    app = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        docs_url="/docs" if settings.debug else None,
        redoc_url="/redoc" if settings.debug else None,
    )
    app.include_router(api_router, prefix=settings.api_prefix)
    register_error_handlers(app)
    return app

app = create_app()


def main() -> None:
    settings = get_settings()
    uvicorn.run(
        "backend.main:app",
        host=settings.host,
        port=settings.port,
        reload=settings.debug,
    )
