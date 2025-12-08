
from fastapi import APIRouter, Depends
from backend.core.security import get_current_user

router = APIRouter(prefix="/optimisation", tags=["Optimisation"])

@router.get("/savings")
def get_savings(user=Depends(get_current_user)):
    monthly = 27.10
    weekly = monthly / 4.345
    daily = monthly / 30

    return {
        "daily_savings": round(daily, 2),
        "weekly_savings": round(weekly, 2),
        "monthly_savings": round(monthly, 2),
        "tip": "Reducing peak-time heating usage can lower energy costs."
    }
