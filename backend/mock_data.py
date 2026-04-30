from sqlalchemy.orm import Session
from database import engine, SessionLocal
import models.models as models
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")

def init_db():
    models.Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Check if we already have data
    if db.query(models.User).first():
        db.close()
        return

    # Create Admin
    admin = models.User(
        name="Admin",
        email="admin@eci.gov.in",
        hashed_password=pwd_context.hash("admin123"),
        role="admin"
    )
    db.add(admin)

    # Create Voter
    voter = models.User(
        name="Arun Kumar",
        email="arun@example.com",
        hashed_password=pwd_context.hash("voter123"),
        role="voter"
    )
    db.add(voter)

    # Create Candidates
    candidates_data = [
        {"name": "Anitha Reddy", "email": "anitha@party.com", "party": "Green Party", "constituency": "Chennai South", "education": "PhD Economics", "assets": "₹2.5 Cr", "criminal_records": 0, "verified": True},
        {"name": "Vijay Singh", "email": "vijay@party.com", "party": "Progressive Alliance", "constituency": "Chennai South", "education": "LLB", "assets": "₹5 Cr", "criminal_records": 1, "verified": True},
        {"name": "Muthu Vel", "email": "muthu@party.com", "party": "Independent", "constituency": "Coimbatore", "education": "B.Tech", "assets": "₹50 Lakhs", "criminal_records": 0, "verified": False},
    ]

    for data in candidates_data:
        user = models.User(
            name=data["name"],
            email=data["email"],
            hashed_password=pwd_context.hash("candidate123"),
            role="candidate"
        )
        db.add(user)
        db.commit()
        db.refresh(user)

        candidate = models.Candidate(
            user_id=user.id,
            party=data["party"],
            constituency=data["constituency"],
            education=data["education"],
            assets=data["assets"],
            criminal_records=data["criminal_records"],
            verified=data["verified"]
        )
        db.add(candidate)

    db.commit()
    db.close()

if __name__ == "__main__":
    init_db()
    print("Mock data initialized.")
