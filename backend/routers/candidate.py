from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models.models as models
import models.schemas as schemas
from database import get_db

router = APIRouter(prefix="/candidates", tags=["candidates"])

@router.get("/", response_model=List[schemas.CandidateResponse])
def get_candidates(db: Session = Depends(get_db)):
    candidates = db.query(models.Candidate).all()
    # We need to include name from user
    results = []
    for c in candidates:
        results.append({
            "id": c.id,
            "user_id": c.user_id,
            "name": c.user.name,
            "party": c.party,
            "constituency": c.constituency,
            "education": c.education,
            "assets": c.assets,
            "criminal_records": c.criminal_records,
            "verified": c.verified
        })
    return results

@router.get("/{constituency}", response_model=List[schemas.CandidateResponse])
def get_candidates_by_constituency(constituency: str, db: Session = Depends(get_db)):
    candidates = db.query(models.Candidate).filter(models.Candidate.constituency.ilike(f"%{constituency}%")).all()
    results = []
    for c in candidates:
        results.append({
            "id": c.id,
            "user_id": c.user_id,
            "name": c.user.name,
            "party": c.party,
            "constituency": c.constituency,
            "education": c.education,
            "assets": c.assets,
            "criminal_records": c.criminal_records,
            "verified": c.verified
        })
    return results
