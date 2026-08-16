from datetime import datetime
from typing import List
from pydantic import BaseModel


class QuizHistoryResponse(BaseModel):
    id: int
    concept: str
    question: str
    options: List[str]
    correct_answer: str
    user_answer: str
    is_correct: bool
    explanation: str | None
    created_at: datetime

    class Config:
        from_attributes = True
