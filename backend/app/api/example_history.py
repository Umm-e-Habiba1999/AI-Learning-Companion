import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.security import get_current_user
from app.database.session import get_db
from app.services.example_history_service import (
    get_example_history,
    get_example_history_by_id,
    delete_example_history,
)
from app.schemas.example_history import ExampleHistoryResponse

router = APIRouter()


@router.get("/history", response_model=list[ExampleHistoryResponse])
async def api_get_example_history(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    records = get_example_history(db, current_user.id)
    result = []
    for record in records:
        examples = json.loads(record.examples) if record.examples else []
        result.append(ExampleHistoryResponse(
            id=record.id,
            concept=record.concept,
            examples=examples,
            created_at=record.created_at,
        ))
    return result


@router.get("/history/{history_id}", response_model=ExampleHistoryResponse)
async def api_get_example_history_detail(
    history_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    record = get_example_history_by_id(db, current_user.id, history_id)
    if not record:
        raise HTTPException(status_code=404, detail="Example history not found")
    examples = json.loads(record.examples) if record.examples else []
    return ExampleHistoryResponse(
        id=record.id,
        concept=record.concept,
        examples=examples,
        created_at=record.created_at,
    )


@router.delete("/history/{history_id}")
async def api_delete_example_history(
    history_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    deleted = delete_example_history(db, current_user.id, history_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Example history not found")
    return {"message": "Example history deleted"}
