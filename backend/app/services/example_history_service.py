import json
from sqlalchemy.orm import Session
from app.models.example_history import ExampleHistory


def save_example_history(
    db: Session,
    user_id: int,
    concept: str,
    examples: list[str],
) -> ExampleHistory:
    record = ExampleHistory(
        user_id=user_id,
        concept=concept,
        examples=json.dumps(examples),
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


def get_example_history(db: Session, user_id: int) -> list[ExampleHistory]:
    return (
        db.query(ExampleHistory)
        .filter(ExampleHistory.user_id == user_id)
        .order_by(ExampleHistory.created_at.desc())
        .all()
    )


def get_example_history_by_id(db: Session, user_id: int, history_id: int) -> ExampleHistory | None:
    return (
        db.query(ExampleHistory)
        .filter(ExampleHistory.id == history_id, ExampleHistory.user_id == user_id)
        .first()
    )


def delete_example_history(db: Session, user_id: int, history_id: int) -> bool:
    record = (
        db.query(ExampleHistory)
        .filter(ExampleHistory.id == history_id, ExampleHistory.user_id == user_id)
        .first()
    )
    if record:
        db.delete(record)
        db.commit()
        return True
    return False
