from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.database import get_db
from app.models.models import Restaurant as RestaurantModel
from app.schemas.schemas import Restaurant, RestaurantCreate

router = APIRouter()

@router.get("/", response_model=List[Restaurant])
async def get_restaurants(
    skip: int = 0,
    limit: int = 100,
    category: Optional[str] = None,
    kosher: Optional[bool] = None,
    db: Session = Depends(get_db)
):
    query = db.query(RestaurantModel)
    
    if category:
        query = query.filter(RestaurantModel.category == category)
    if kosher is not None:
        query = query.filter(RestaurantModel.kosher == kosher)
    
    restaurants = query.offset(skip).limit(limit).all()
    return restaurants

@router.get("/{restaurant_id}", response_model=Restaurant)
async def get_restaurant(restaurant_id: int, db: Session = Depends(get_db)):
    restaurant = db.query(RestaurantModel).filter(RestaurantModel.id == restaurant_id).first()
    if not restaurant:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Restaurant non trouvé"
        )
    return restaurant

@router.post("/", response_model=Restaurant, status_code=status.HTTP_201_CREATED)
async def create_restaurant(restaurant: RestaurantCreate, db: Session = Depends(get_db)):
    db_restaurant = RestaurantModel(**restaurant.dict())
    db.add(db_restaurant)
    db.commit()
    db.refresh(db_restaurant)
    return db_restaurant

@router.put("/{restaurant_id}", response_model=Restaurant)
async def update_restaurant(
    restaurant_id: int,
    restaurant: RestaurantCreate,
    db: Session = Depends(get_db)
):
    db_restaurant = db.query(RestaurantModel).filter(RestaurantModel.id == restaurant_id).first()
    if not db_restaurant:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Restaurant non trouvé"
        )
    
    for key, value in restaurant.dict().items():
        setattr(db_restaurant, key, value)
    
    db.commit()
    db.refresh(db_restaurant)
    return db_restaurant

@router.delete("/{restaurant_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_restaurant(restaurant_id: int, db: Session = Depends(get_db)):
    db_restaurant = db.query(RestaurantModel).filter(RestaurantModel.id == restaurant_id).first()
    if not db_restaurant:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Restaurant non trouvé"
        )
    
    db.delete(db_restaurant)
    db.commit()
    return None

@router.get("/search/", response_model=List[Restaurant])
async def search_restaurants(
    q: str = Query(..., min_length=2),
    db: Session = Depends(get_db)
):
    restaurants = db.query(RestaurantModel).filter(
        RestaurantModel.name.ilike(f"%{q}%") |
        RestaurantModel.description.ilike(f"%{q}%")
    ).all()
    return restaurants
