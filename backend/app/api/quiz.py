import json
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.core.security import get_current_user
from app.database.session import get_db
from app.services.quiz_service import get_quiz_for_concept
from app.services.quiz_session_service import (
    create_quiz_session,
    get_quiz_session,
    delete_quiz_session,
)
from app.services.progress_service import record_quiz_attempt
from app.services.quiz_history_service import save_quiz_history
from app.services.context_detector import detect_class_level


router = APIRouter()


class QuizRequest(BaseModel):
    concept: str


class QuizSubmitRequest(BaseModel):
    quiz_id: int
    selected_answer: str


@router.post("/quiz")
async def quiz(
    quiz_input: QuizRequest,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    try:
        class_level = detect_class_level(quiz_input.concept)
        quiz_data = await get_quiz_for_concept(quiz_input.concept, class_level)

        options = quiz_data["options"]
        question = quiz_data["question"]
        correct_answer = quiz_data["correct_answer"]
        explanation = quiz_data["explanation"]

        session = create_quiz_session(
            db=db,
            user_id=current_user.id,
            concept=quiz_input.concept,
            question=question,
            correct_answer=correct_answer,
            options=options,
            explanation=explanation,
        )

        return {
            "quiz_id": session.id,
            "question": session.question,
            "options": json.loads(session.options),
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=503, detail=str(e))


@router.post("/quiz/submit")
async def submit_quiz(
    submit_input: QuizSubmitRequest,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    session = get_quiz_session(db, submit_input.quiz_id)

    if not session:
        raise HTTPException(status_code=404, detail="Quiz session not found")

    if session.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Quiz session does not belong to the current user")

    is_correct = submit_input.selected_answer == session.correct_answer

    record_quiz_attempt(
        db=db,
        user_id=current_user.id,
        concept=session.concept,
        passed=is_correct,
    )

    save_quiz_history(
        db=db,
        user_id=current_user.id,
        concept=session.concept,
        question=session.question,
        options=json.loads(session.options),
        correct_answer=session.correct_answer,
        user_answer=submit_input.selected_answer,
        is_correct=is_correct,
        explanation=session.explanation,
    )

    delete_quiz_session(db=db, quiz_id=submit_input.quiz_id)

    return {
        "is_correct": is_correct,
        "correct_answer": session.correct_answer,
        "explanation": session.explanation,
    }
