import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.security import get_current_user
from app.database.session import get_db
from app.services.quiz_history_service import (
    get_quiz_history,
    get_quiz_history_by_id,
    delete_quiz_history,
)
from app.schemas.quiz_history import QuizHistoryResponse

router = APIRouter()


@router.get("/history", response_model=list[QuizHistoryResponse])
async def api_get_quiz_history(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    records = get_quiz_history(db, current_user.id)
    result = []
    for record in records:
        options = json.loads(record.options) if record.options else []
        result.append(QuizHistoryResponse(
            id=record.id,
            concept=record.concept,
            question=record.question,
            options=options,
            correct_answer=record.correct_answer,
            user_answer=record.user_answer,
            is_correct=record.is_correct,
            explanation=record.explanation,
            created_at=record.created_at,
        ))
    return result


@router.get("/history/{history_id}", response_model=QuizHistoryResponse)
async def api_get_quiz_history_detail(
    history_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    record = get_quiz_history_by_id(db, current_user.id, history_id)
    if not record:
        raise HTTPException(status_code=404, detail="Quiz history not found")
    options = json.loads(record.options) if record.options else []
    return QuizHistoryResponse(
        id=record.id,
        concept=record.concept,
        question=record.question,
        options=options,
        correct_answer=record.correct_answer,
        user_answer=record.user_answer,
        is_correct=record.is_correct,
        explanation=record.explanation,
        created_at=record.created_at,
    )


@router.delete("/history/{history_id}")
async def api_delete_quiz_history(
    history_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    deleted = delete_quiz_history(db, current_user.id, history_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Quiz history not found")
    return {"message": "Quiz history deleted"}
