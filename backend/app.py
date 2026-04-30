from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import models.models as models
from database import engine
from routers import auth, candidate, dashboard_api

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Jan-Mat Nexus API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(candidate.router)
app.include_router(dashboard_api.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Jan-Mat Nexus API"}

