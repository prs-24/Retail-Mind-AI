from fastapi import APIRouter

from app.api.v1.endpoints import (
    health,
    products,
    recommendations,
    forecast,
)

from app.api.v1.endpoints import forecast

api_router = APIRouter()

api_router.include_router(health.router)
api_router.include_router(products.router)
api_router.include_router(recommendations.router)
api_router.include_router(forecast.router)