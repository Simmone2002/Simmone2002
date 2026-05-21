from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import resend
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
RECIPIENT_EMAIL = os.environ.get('RECIPIENT_EMAIL', '')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ---------- Models ----------
class RSVPCreate(BaseModel):
    name: str
    guests: int = Field(ge=1, le=20)
    events: List[str] = Field(default_factory=list)
    dietary: Optional[str] = ""
    message: Optional[str] = ""
    email: Optional[str] = ""


class RSVP(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    guests: int
    events: List[str]
    dietary: str = ""
    message: str = ""
    email: str = ""
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


def _build_email_html(rsvp: RSVP) -> str:
    events_str = ", ".join(rsvp.events) if rsvp.events else "None"
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="font-family: Georgia, serif; background:#FDFCF9; color:#2A2522; padding:32px;">
      <tr><td>
        <table width="560" align="center" cellpadding="0" cellspacing="0" style="background:#FFFFFF; border:1px solid #E8E2D2; padding:40px;">
          <tr><td style="text-align:center; padding-bottom:24px; border-bottom:1px solid #E8E2D2;">
            <div style="font-family: 'Great Vibes', cursive; color:#D4AF37; font-size:28px; letter-spacing:1px;">A new RSVP</div>
            <div style="font-family: Georgia, serif; font-size:22px; letter-spacing:6px; margin-top:8px;">SIMMONE &amp; KAAMIL</div>
          </td></tr>
          <tr><td style="padding-top:24px;">
            <p style="margin:0 0 12px;"><strong>Name:</strong> {rsvp.name}</p>
            <p style="margin:0 0 12px;"><strong>Guests:</strong> {rsvp.guests}</p>
            <p style="margin:0 0 12px;"><strong>Attending:</strong> {events_str}</p>
            <p style="margin:0 0 12px;"><strong>Email:</strong> {rsvp.email or '—'}</p>
            <p style="margin:0 0 12px;"><strong>Dietary:</strong> {rsvp.dietary or '—'}</p>
            <p style="margin:0 0 12px;"><strong>Message:</strong></p>
            <p style="margin:0; font-style:italic; color:#555;">{rsvp.message or '—'}</p>
          </td></tr>
          <tr><td style="padding-top:32px; text-align:center; color:#9CAF88; font-size:12px; letter-spacing:2px;">
            WITH LOVE, S &amp; K
          </td></tr>
        </table>
      </td></tr>
    </table>
    """


async def _send_rsvp_email(rsvp: RSVP) -> Optional[str]:
    if not resend.api_key or not RECIPIENT_EMAIL:
        logger.warning("Resend not configured; skipping email send")
        return None
    params = {
        "from": SENDER_EMAIL,
        "to": [RECIPIENT_EMAIL],
        "subject": f"New RSVP — {rsvp.name} ({rsvp.guests} guests)",
        "html": _build_email_html(rsvp),
    }
    try:
        email = await asyncio.to_thread(resend.Emails.send, params)
        return email.get("id") if isinstance(email, dict) else None
    except Exception as e:
        logger.error(f"Resend send failed: {e}")
        return None


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Simmone & Kaamil — invitation API"}


@api_router.post("/rsvp", response_model=RSVP)
async def create_rsvp(payload: RSVPCreate):
    rsvp = RSVP(**payload.model_dump())
    doc = rsvp.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.rsvps.insert_one(doc)
    # Fire-and-await email but never block save on errors
    await _send_rsvp_email(rsvp)
    return rsvp


@api_router.get("/rsvps", response_model=List[RSVP])
async def list_rsvps():
    rows = await db.rsvps.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for r in rows:
        if isinstance(r.get('created_at'), str):
            try:
                r['created_at'] = datetime.fromisoformat(r['created_at'])
            except ValueError:
                r['created_at'] = datetime.now(timezone.utc)
    return rows


@api_router.get("/health")
async def health():
    return {"status": "ok", "resend": bool(resend.api_key), "recipient": bool(RECIPIENT_EMAIL)}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
