import json
from sqlalchemy.orm import Session
from app.models.quiz_history import QuizHistory


def save_quiz_history(
    db: Session,
    user_id: int,
    concept: str,
    question: str,
    options: list[str],
    correct_answer: str,
    user_answer: str,
    is_correct: bool,
    explanation: str | None = None,
) -> QuizHistory:
    record = QuizHistory(
        user_id=user_id,
        concept=concept,
        question=question,
        options=json.dumps(options),
        correct_answer=correct_answer,
        user_answer=user_answer,
        is_correct=is_correct,
        explanation=explanation,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


def get_quiz_history(db: Session, user_id: int) -> list[QuizHistory]:
    return (
        db.query(QuizHistory)
        .filter(QuizHistory.user_id == user_id)
        .order_by(QuizHistory.created_at.desc())
        .all()
    )


def get_quiz_history_by_id(db: Session, user_id: int, history_id: int) -> QuizHistory | None:
    return (
        db.query(QuizHistory)
        .filter(QuizHistory.id == history_id, QuizHistory.user_id == user_id)
        .first()
    )


def delete_quiz_history(db: Session, user_id: int, history_id: int) -> bool:
    record = (
        db.query(QuizHistory)
        .filter(QuizHistory.id == history_id, QuizHistory.user_id == user_id)
        .first()
    )
    if record:
        db.delete(record)
        db.commit()
        return True
    return False
