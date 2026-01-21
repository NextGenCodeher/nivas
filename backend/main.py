from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import math

app = FastAPI()

# Enable CORS so your frontend can talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Participant(BaseModel):
    name: str
    blood_type: str
    lat: float
    lon: float
    urgency: int  # 1-10

@app.post("/match")
async def match_engine(donor: Participant, recipients: List[Participant]):
    matches = []
    for r in recipients:
        if r.blood_type == donor.blood_type:
            # Haversine Distance
            dist = math.sqrt((r.lat - donor.lat)**2 + (r.lon - donor.lon)**2) * 111 
            # Top 1% Scoring Formula
            score = (r.urgency * 10) - (dist * 0.1)
            matches.append({
                "name": r.name,
                "score": round(max(score, 0), 2),
                "distance": f"{round(dist, 1)} km",
                "status": "Critical" if r.urgency > 8 else "Stable"
            })
    return sorted(matches, key=lambda x: x['score'], reverse=True)