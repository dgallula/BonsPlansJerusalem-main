from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.models import BonPlan as BonPlanModel
from app.schemas.schemas import BonPlan, BonPlanCreate

router = APIRouter()

@router.get("/", response_model=List[BonPlan])
async def get_bons_plans(
    skip: int = 0,
    limit: int = 100,
    active_only: bool = True,
    db: Session = Depends(get_db)
):
    query = db.query(BonPlanModel)
    
    if active_only:
        query = query.filter(BonPlanModel.is_active == True)
    
    bons_plans = query.offset(skip).limit(limit).all()
    return bons_plans

@router.get("/{bon_plan_id}", response_model=BonPlan)
async def get_bon_plan(bon_plan_id: int, db: Session = Depends(get_db)):
    bon_plan = db.query(BonPlanModel).filter(BonPlanModel.id == bon_plan_id).first()
    if not bon_plan:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Bon plan non trouvé"
        )
    return bon_plan

@router.post("/", response_model=BonPlan, status_code=status.HTTP_201_CREATED)
async def create_bon_plan(bon_plan: BonPlanCreate, db: Session = Depends(get_db)):
    db_bon_plan = BonPlanModel(**bon_plan.dict())
    db.add(db_bon_plan)
    db.commit()
    db.refresh(db_bon_plan)
    return db_bon_plan

@router.put("/{bon_plan_id}", response_model=BonPlan)
async def update_bon_plan(
    bon_plan_id: int,
    bon_plan: BonPlanCreate,
    db: Session = Depends(get_db)
):
    db_bon_plan = db.query(BonPlanModel).filter(BonPlanModel.id == bon_plan_id).first()
    if not db_bon_plan:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Bon plan non trouvé"
        )
    
    for key, value in bon_plan.dict().items():
        setattr(db_bon_plan, key, value)
    
    db.commit()
    db.refresh(db_bon_plan)
    return db_bon_plan

@router.delete("/{bon_plan_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_bon_plan(bon_plan_id: int, db: Session = Depends(get_db)):
    db_bon_plan = db.query(BonPlanModel).filter(BonPlanModel.id == bon_plan_id).first()
    if not db_bon_plan:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Bon plan non trouvé"
        )
    
    db.delete(db_bon_plan)
    db.commit()
    return None
