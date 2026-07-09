from fastapi import APIRouter

from app.ai.recommendation_engine import RecommendationEngine

router = APIRouter(
    prefix="/recommendations",
    tags=["AI Recommendations"]
)

engine = RecommendationEngine()


@router.get("/{product_name}")
def recommend(product_name: str):

    return engine.recommend(product_name)