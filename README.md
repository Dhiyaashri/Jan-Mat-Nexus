# Jan-Mat Nexus 🗳️

Jan-Mat Nexus is a next-generation smart election platform designed for the 2026 Indian electoral ecosystem. It provides comprehensive tools for Voters, Candidates, and Election Commission Admins (ECI).

## Features
- **Voter Roadmap**: Step-by-step guidance for voters, from registration to polling day.
- **Candidate Dashboard**: AI-powered campaign control center with real-time constituency demographic analytics, compliance checking, and a manifesto "Reels" video feed.
- **Admin Command Center (ECI)**: Live data visualization, global user management, and automated AI compliance monitoring for candidates.
- **AI Compliance Guard**: Built-in NLP system to analyze campaign texts and videos to ensure strict adherence to ECI guidelines (flags hate speech, requires AI labels).
- **Participation Certificate**: Automated PDF generation for verified candidates.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Vite, Chart.js / Recharts
- **Backend**: FastAPI (Python), SQLite
- **Data**: Handled via CSV datasets (`voters_10000.csv`, `candidates_500.csv`, `constituencies_10000.csv`)

## Setup Instructions

### 1. Backend Setup
```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app:app --reload --port 8080
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:8080`.