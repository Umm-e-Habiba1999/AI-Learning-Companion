from fastapi import FastAPI
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware
from app.api.auth import router as auth_router
from app.api.chat import router as chat_router
from app.api.examples import router as examples_router
from app.api.progress import router as progress_router
from app.api.quiz import router as quiz_router
from app.api.example_history import router as example_history_router
from app.api.quiz_history import router as quiz_history_router
from app.database.session import engine
from app.database.base import Base
from app.models.user import User
from app.models.conversation import Conversation
from app.models.message import Message
from app.models.progress import Progress
from app.models.quiz_session import QuizSession
from app.models.example_history import ExampleHistory
from app.models.quiz_history import QuizHistory
from app.services.http_client import close_http_client

Base.metadata.create_all(bind=engine)


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield
    await close_http_client()

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/dashboard")
def dashboard():
    return {"message": "Welcome to your dashboard"}

app.include_router(auth_router, prefix="/api/auth", tags=["auth"])
app.include_router(chat_router, prefix="/api", tags=["chat"])
app.include_router(examples_router, prefix="/api", tags=["examples"])
app.include_router(progress_router, prefix="/api", tags=["progress"])
app.include_router(quiz_router, prefix="/api", tags=["quiz"])
app.include_router(example_history_router, prefix="/api/examples", tags=["example-history"])
app.include_router(quiz_history_router, prefix="/api/quiz", tags=["quiz-history"])
app.include_router(progress_router, prefix="/api", tags=["progress"])
