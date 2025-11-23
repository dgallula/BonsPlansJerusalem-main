from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    name: str

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(UserBase):
    id: int
    is_active: bool
    is_admin: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

# Restaurant Schemas
class RestaurantBase(BaseModel):
    name: str
    description: str
    category: str
    location: str
    phone: Optional[str] = None
    website: Optional[str] = None
    price_range: str
    kosher: bool = True
    certification: Optional[str] = None

class RestaurantCreate(RestaurantBase):
    long_description: Optional[str] = None
    image: Optional[str] = None
    features: Optional[List[str]] = None
    opening_hours: Optional[dict] = None

class Restaurant(RestaurantBase):
    id: int
    long_description: Optional[str] = None
    image: Optional[str] = None
    rating: float
    total_ratings: int
    features: Optional[List[str]] = None
    opening_hours: Optional[dict] = None
    created_at: datetime
    
    class Config:
        from_attributes = True

# Bon Plan Schemas
class BonPlanBase(BaseModel):
    title: str
    description: str
    discount: str

class BonPlanCreate(BonPlanBase):
    restaurant_id: Optional[int] = None
    valid_from: Optional[datetime] = None
    valid_until: Optional[datetime] = None
    code: Optional[str] = None
    image: Optional[str] = None

class BonPlan(BonPlanBase):
    id: int
    restaurant_id: Optional[int] = None
    valid_from: Optional[datetime] = None
    valid_until: Optional[datetime] = None
    code: Optional[str] = None
    image: Optional[str] = None
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Blog Schemas
class BlogPostBase(BaseModel):
    title: str
    content: str
    excerpt: Optional[str] = None

class BlogPostCreate(BlogPostBase):
    slug: str
    image: Optional[str] = None
    published: bool = False

class BlogPost(BlogPostBase):
    id: int
    slug: str
    image: Optional[str] = None
    author_id: int
    published: bool
    published_at: Optional[datetime] = None
    created_at: datetime
    
    class Config:
        from_attributes = True

# Contact Schemas
class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    subject: Optional[str] = None
    message: str

class ContactMessage(ContactMessageCreate):
    id: int
    is_read: bool
    created_at: datetime
    
    class Config:
        from_attributes = True
