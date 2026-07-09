from fastapi import APIRouter, HTTPException

from app.ai.forecasting import forecast

router = APIRouter(
    prefix="/forecast",
    tags=["Forecast"]
)


@router.get("/{product_id}")
def get_forecast(product_id: int, days: int = 30):

    try:
        predictions = forecast(product_id, days)

        return {
            "product_id": product_id,
            "days": days,
            "forecast": predictions
        }

    except FileNotFoundError as e:
        raise HTTPException(
            status_code=404,
            detail=str(e)
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )