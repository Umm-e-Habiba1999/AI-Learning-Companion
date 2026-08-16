from pydantic import BaseModel


class ProgressResponse(BaseModel):
    progress_percent: int
    topics_completed: int
    total_attempts: int
    current_goal: str
