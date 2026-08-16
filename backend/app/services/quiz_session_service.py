import json
from sqlalchemy.orm import Session
from app.models.quiz_session import QuizSession


def create_quiz_session(
    db: Session,
    user_id: int,
    concept: str,
    question: str,
    correct_answer: str,
    options: list[str],
    explanation: str,
):
    options_json = json.dumps(options)
    session = QuizSession(
        user_id=user_id,
        concept=concept,
        question=question,
        correct_answer=correct_answer,
        options=options_json,
        explanation=explanation,
    )
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


def get_quiz_session(db: Session, quiz_id: int):
    return db.query(QuizSession).filter(QuizSession.id == quiz_id).first()


def delete_quiz_session(db: Session, quiz_id: int):
    session = db.query(QuizSession).filter(QuizSession.id == quiz_id).first()
    if session:
        db.delete(session)
        db.commit()
    return session
