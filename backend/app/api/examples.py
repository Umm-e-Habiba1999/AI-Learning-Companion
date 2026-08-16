from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.core.security import get_current_user
from app.database.session import get_db
from app.services.examples_service import get_examples_for_concept
from app.services.context_detector import detect_class_level
from app.services.example_history_service import save_example_history

router = APIRouter()

class ExampleRequest(BaseModel):
    concept: str

@router.post("/examples")
async def get_examples(request: ExampleRequest, current_user = Depends(get_current_user), db: Session = Depends(get_db)):
    try:
        class_level = detect_class_level(request.concept)
        examples = await get_examples_for_concept(request.concept, class_level)
        save_example_history(
            db=db,
            user_id=current_user.id,
            concept=request.concept,
            examples=examples,
        )
        return {"concept": request.concept, "examples": examples}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=503, detail=str(e))
