from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from app.database.base import Base
from datetime import datetime


class ExampleHistory(Base):
    __tablename__ = "example_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    concept = Column(String, nullable=False)
    examples = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
