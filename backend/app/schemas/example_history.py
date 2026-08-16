from datetime import datetime
from typing import List
from pydantic import BaseModel


class ExampleHistoryResponse(BaseModel):
    id: int
    concept: str
    examples: List[str]
    created_at: datetime

    class Config:
        from_attributes = True
