"""API v1 router. Includes one router per resource."""

from fastapi import APIRouter

from backend.api.v1.endpoints import health

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
