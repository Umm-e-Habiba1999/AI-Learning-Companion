from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.security import get_current_user
from app.database.session import get_db
from app.services.chat_service import get_ai_response, detect_context
from app.services.conversation_service import (
    create_conversation,
    get_conversations,
    get_conversation,
    delete_conversation,
    add_message,
    get_messages,
    update_conversation_title,
    generate_title,
)
from app.schemas.chat import (
    ChatRequest,
    ChatResponse,
    ConversationResponse,
    ConversationDetail,
)
from pydantic import BaseModel

router = APIRouter()


class RenameRequest(BaseModel):
    title: str


@router.post("/chat")
async def chat(
    chat_input: ChatRequest,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    try:
        if chat_input.conversation_id:
            conversation = get_conversation(db, chat_input.conversation_id, current_user.id)
            if not conversation:
                raise HTTPException(status_code=404, detail="Conversation not found")
        else:
            title = generate_title(chat_input.message)
            conversation = create_conversation(db=db, user_id=current_user.id, title=title)

        add_message(db=db, conversation_id=conversation.id, role="user", content=chat_input.message)

        if conversation.title == "New Conversation":
            new_title = generate_title(chat_input.message)
            conversation = update_conversation_title(db, conversation.id, new_title)

        history = get_messages(db, conversation.id)
        history_messages = [
            {"role": msg.role, "content": msg.content} for msg in history
        ]

        ctx = detect_context(chat_input.message)

        ai_response = await get_ai_response(
            message=chat_input.message,
            conversation_history=history_messages,
            class_level=ctx["class_level"],
            language=ctx["language"],
            brief_mode=ctx["brief_mode"],
        )

        add_message(db=db, conversation_id=conversation.id, role="assistant", content=ai_response)

        return {
            "response": ai_response,
            "conversation_id": conversation.id,
            "title": conversation.title,
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=503, detail=str(e))


@router.post("/chat/conversations", response_model=ConversationResponse)
async def api_create_conversation(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    conversation = create_conversation(db=db, user_id=current_user.id)
    return conversation


@router.get("/chat/conversations", response_model=list[ConversationResponse])
async def api_list_conversations(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return get_conversations(db=db, user_id=current_user.id)


@router.get("/chat/conversations/{conversation_id}", response_model=ConversationDetail)
async def api_get_conversation(
    conversation_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    conversation = get_conversation(db, conversation_id, current_user.id)
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")
    return conversation


@router.put("/chat/conversations/{conversation_id}")
async def api_rename_conversation(
    conversation_id: int,
    rename_input: RenameRequest,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    conversation = get_conversation(db, conversation_id, current_user.id)
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")
    conversation = update_conversation_title(db, conversation_id, rename_input.title)
    return {"message": "Conversation renamed", "title": conversation.title}


@router.delete("/chat/conversations/{conversation_id}")
async def api_delete_conversation(
    conversation_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    deleted = delete_conversation(db=db, conversation_id=conversation_id, user_id=current_user.id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Conversation not found")
    return {"message": "Conversation deleted"}
