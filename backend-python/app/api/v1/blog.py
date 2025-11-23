from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.models import BlogPost as BlogPostModel
from app.schemas.schemas import BlogPost, BlogPostCreate

router = APIRouter()

@router.get("/", response_model=List[BlogPost])
async def get_blog_posts(
    skip: int = 0,
    limit: int = 100,
    published_only: bool = True,
    db: Session = Depends(get_db)
):
    query = db.query(BlogPostModel)
    
    if published_only:
        query = query.filter(BlogPostModel.published == True)
    
    posts = query.order_by(BlogPostModel.created_at.desc()).offset(skip).limit(limit).all()
    return posts

@router.get("/{slug}", response_model=BlogPost)
async def get_blog_post(slug: str, db: Session = Depends(get_db)):
    post = db.query(BlogPostModel).filter(BlogPostModel.slug == slug).first()
    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Article non trouvé"
        )
    return post

@router.post("/", response_model=BlogPost, status_code=status.HTTP_201_CREATED)
async def create_blog_post(post: BlogPostCreate, db: Session = Depends(get_db)):
    # Vérifier si le slug existe déjà
    existing_post = db.query(BlogPostModel).filter(BlogPostModel.slug == post.slug).first()
    if existing_post:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un article avec ce slug existe déjà"
        )
    
    db_post = BlogPostModel(**post.dict(), author_id=1)  # TODO: Get from current user
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post

@router.put("/{post_id}", response_model=BlogPost)
async def update_blog_post(
    post_id: int,
    post: BlogPostCreate,
    db: Session = Depends(get_db)
):
    db_post = db.query(BlogPostModel).filter(BlogPostModel.id == post_id).first()
    if not db_post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Article non trouvé"
        )
    
    for key, value in post.dict().items():
        setattr(db_post, key, value)
    
    db.commit()
    db.refresh(db_post)
    return db_post

@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_blog_post(post_id: int, db: Session = Depends(get_db)):
    db_post = db.query(BlogPostModel).filter(BlogPostModel.id == post_id).first()
    if not db_post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Article non trouvé"
        )
    
    db.delete(db_post)
    db.commit()
    return None
