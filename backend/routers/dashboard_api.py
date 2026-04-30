import os
import csv
from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])

# Mock dataset paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOTERS_CSV = os.path.join(BASE_DIR, "voters_10000.csv")
CANDIDATES_CSV = os.path.join(BASE_DIR, "candidates_500.csv")
CONSTITUENCIES_CSV = os.path.join(BASE_DIR, "constituencies_10000.csv")

def read_csv(file_path, limit=None):
    data = []
    try:
        with open(file_path, mode='r', encoding='utf-8') as file:
            reader = csv.DictReader(file)
            for i, row in enumerate(reader):
                if limit and i >= limit:
                    break
                data.append(row)
    except Exception as e:
        print(f"Error reading {file_path}: {e}")
    return data

@router.get("/constituency/{name}")
def get_constituency_analytics(name: str):
    # Fallback mock data if CSV parsing fails or is empty
    return {
        "name": name,
        "age_distribution": [15000, 32000, 25000, 10000],
        "literacy_rate": 82.5,
        "occupation_split": {"Agriculture": 30, "IT/Services": 40, "Business": 20, "Other": 10}
    }

@router.get("/admin/users")
def get_admin_users():
    voters = read_csv(VOTERS_CSV, limit=50)
    candidates = read_csv(CANDIDATES_CSV, limit=50)
    
    users = []
    for v in voters:
        users.append({"id": f"v_{v.get('voter_id', '')}", "name": v.get("name", "Unknown"), "role": "Voter", "status": "Active"})
        
    for c in candidates:
        users.append({"id": f"c_{c.get('candidate_id', '')}", "name": c.get("name", "Unknown"), "role": "Candidate", "status": "Pending Verification"})
        
    return users

@router.get("/admin/stats")
def get_admin_stats():
    return {
        "total_voters": "1,200,450",
        "total_candidates": "452",
        "active_elections": "3",
        "compliance_alerts": 14
    }
