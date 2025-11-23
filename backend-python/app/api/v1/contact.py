from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.models import ContactMessage as ContactMessageModel
from app.schemas.schemas import ContactMessage, ContactMessageCreate

router = APIRouter()

@router.post("/", response_model=ContactMessage, status_code=status.HTTP_201_CREATED)
async def create_contact_message(message: ContactMessageCreate, db: Session = Depends(get_db)):
    db_message = ContactMessageModel(**message.dict())
    db.add(db_message)
    db.commit()
    db.refresh(db_message)
    
    # TODO: Envoyer un email de notification
    
    return db_message

@router.get("/", response_model=List[ContactMessage])
async def get_contact_messages(
    skip: int = 0,
    limit: int = 100,
    unread_only: bool = False,
    db: Session = Depends(get_db)
):
    query = db.query(ContactMessageModel)
    
    if unread_only:
        query = query.filter(ContactMessageModel.is_read == False)
    
    messages = query.order_by(ContactMessageModel.created_at.desc()).offset(skip).limit(limit).all()
    return messages

@router.put("/{message_id}/read", response_model=ContactMessage)
async def mark_message_as_read(message_id: int, db: Session = Depends(get_db)):
    db_message = db.query(ContactMessageModel).filter(ContactMessageModel.id == message_id).first()
    if not db_message:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message non trouvé"
        )
    
    db_message.is_read = True
    db.commit()
    db.refresh(db_message)
    return db_message

@router.delete("/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_contact_message(message_id: int, db: Session = Depends(get_db)):
    db_message = db.query(ContactMessageModel).filter(ContactMessageModel.id == message_id).first()
    if not db_message:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message non trouvé"
        )
    
    db.delete(db_message)
    db.commit()
    return None
