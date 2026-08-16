from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.security import get_current_user
from app.database.session import get_db
from app.services.progress_service import get_progress
from app.schemas.progress import ProgressResponse


router = APIRouter()


@router.get("/progress", response_model=ProgressResponse)
async def read_progress(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return get_progress(db=db, user_id=current_user.id)
