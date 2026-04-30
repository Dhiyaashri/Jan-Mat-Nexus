from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Float
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String) # "voter", "candidate", "admin"

class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    party = Column(String)
    constituency = Column(String)
    education = Column(String)
    assets = Column(String)
    criminal_records = Column(Integer, default=0)
    verified = Column(Boolean, default=False)
    
    user = relationship("User")

class Voter(Base):
    __tablename__ = "voters"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    constituency = Column(String)
    voter_id_number = Column(String, unique=True, index=True)
    
    user = relationship("User")
