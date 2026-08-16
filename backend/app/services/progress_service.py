from sqlalchemy.orm import Session
from app.core.config import settings
from app.models.progress import Progress


def get_progress(db: Session, user_id: int):
    attempts = db.query(Progress).filter(Progress.user_id == user_id).all()
    total_attempts = len(attempts)
    correct_count = sum(1 for a in attempts if a.passed)

    if total_attempts == 0:
        progress_percent = 0
    else:
        progress_percent = round((correct_count / total_attempts) * 100)

    topics_completed = correct_count

    if total_attempts == 0:
        current_goal = "Start your first quiz to begin your learning journey."
    else:
        threshold_low = settings.PROGRESS_GOAL_THRESHOLD_LOW
        threshold_high = settings.PROGRESS_GOAL_THRESHOLD_HIGH

        if progress_percent < threshold_low:
            current_goal = f"Keep practicing - you've completed {topics_completed} quizzes!"
        elif progress_percent < threshold_high:
            current_goal = f"Well done! You've mastered {topics_completed} concepts."
        else:
            current_goal = f"Excellent work! You've mastered {topics_completed} concepts."

    return {
        "progress_percent": progress_percent,
        "topics_completed": topics_completed,
        "total_attempts": total_attempts,
        "current_goal": current_goal,
    }


def record_quiz_attempt(db: Session, user_id: int, concept: str, passed: bool):
    progress = Progress(
        user_id=user_id,
        concept=concept,
        passed=passed,
    )
    db.add(progress)
    db.commit()
    db.refresh(progress)
    return progress
