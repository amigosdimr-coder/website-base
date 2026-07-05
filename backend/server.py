from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')

app = FastAPI()
api_router = APIRouter(prefix="/api")

# ============ MODELS ============
class Property(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    slug: str
    title: str
    description: str
    price: int  # in INR
    priceLabel: Optional[str] = None  # e.g., "1.25 Cr"
    listingType: str  # 'sale' | 'rent'
    propertyType: str  # 'apartment' | 'villa' | 'plot' | 'independent'
    bhk: int
    bathrooms: int
    areaSqft: int
    city: str
    locality: str
    address: str
    lat: Optional[float] = None
    lng: Optional[float] = None
    images: List[str] = []
    panoramaUrl: Optional[str] = None
    amenities: List[str] = []
    furnishing: Optional[str] = None
    ageYears: Optional[int] = None
    parking: Optional[int] = None
    floor: Optional[str] = None
    facing: Optional[str] = None
    postedBy: Optional[str] = "Owner"
    postedByName: Optional[str] = "Ravi Sharma"
    postedByPhone: Optional[str] = "+91 98765 43210"
    featured: bool = False
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class PropertyCreate(BaseModel):
    title: str
    description: str
    price: int
    priceLabel: Optional[str] = None
    listingType: str
    propertyType: str
    bhk: int
    bathrooms: int = 1
    areaSqft: int
    city: str
    locality: str
    address: str
    images: List[str] = []
    panoramaUrl: Optional[str] = None
    amenities: List[str] = []
    furnishing: Optional[str] = None
    postedByName: Optional[str] = None
    postedByPhone: Optional[str] = None

class Reel(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    propertyId: Optional[str] = None
    title: str
    caption: str
    videoUrl: str  # youtube shorts or mp4
    thumbnailUrl: str
    videoType: str = "youtube"  # 'youtube' | 'mp4'
    author: str = "residin.in"
    likes: int = 0
    comments: int = 0
    city: Optional[str] = None
    price: Optional[str] = None
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class ReelCreate(BaseModel):
    propertyId: Optional[str] = None
    title: str
    caption: str
    videoUrl: str
    thumbnailUrl: str
    videoType: str = "youtube"
    city: Optional[str] = None
    price: Optional[str] = None

class Inquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    propertyId: str
    name: str
    email: str
    phone: str
    message: Optional[str] = None
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class InquiryCreate(BaseModel):
    propertyId: str
    name: str
    email: str
    phone: str
    message: Optional[str] = None

class Lead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    propertyId: str
    name: str
    email: str
    phone: str
    intent: str = "price_reveal"  # 'price_reveal' | 'visit' | 'callback'
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class LeadCreate(BaseModel):
    propertyId: str
    name: str
    email: str
    phone: str
    intent: Optional[str] = "price_reveal"

class Review(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    rating: int  # 1-5
    comment: str
    city: Optional[str] = None
    avatar: Optional[str] = None
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class ReviewCreate(BaseModel):
    name: str
    rating: int
    comment: str
    city: Optional[str] = None

class ChatRequest(BaseModel):
    session_id: str
    message: str

class ChatResponse(BaseModel):
    reply: str
    session_id: str

# ============ HELPERS ============
def strip_id(doc: dict) -> dict:
    if not doc:
        return doc
    doc.pop("_id", None)
    return doc

def slugify(s: str, suffix: str) -> str:
    base = "-".join(s.lower().split())
    base = "".join(c for c in base if c.isalnum() or c == "-")
    return f"{base}-{suffix[:6]}"

# ============ ROUTES ============
@api_router.get("/")
async def root():
    return {"message": "residin.in API"}

@api_router.get("/properties", response_model=List[Property])
async def list_properties(
    city: Optional[str] = None,
    propertyType: Optional[str] = None,
    listingType: Optional[str] = None,
    bhk: Optional[int] = None,
    priceMin: Optional[int] = None,
    priceMax: Optional[int] = None,
    featured: Optional[bool] = None,
    q: Optional[str] = None,
    limit: int = 50,
):
    query: dict = {}
    if city:
        query["city"] = {"$regex": f"^{city}$", "$options": "i"}
    if propertyType:
        query["propertyType"] = propertyType
    if listingType:
        query["listingType"] = listingType
    if bhk is not None:
        query["bhk"] = bhk
    if priceMin is not None or priceMax is not None:
        pr = {}
        if priceMin is not None:
            pr["$gte"] = priceMin
        if priceMax is not None:
            pr["$lte"] = priceMax
        query["price"] = pr
    if featured is not None:
        query["featured"] = featured
    if q:
        query["$or"] = [
            {"title": {"$regex": q, "$options": "i"}},
            {"locality": {"$regex": q, "$options": "i"}},
            {"city": {"$regex": q, "$options": "i"}},
            {"address": {"$regex": q, "$options": "i"}},
        ]
    docs = await db.properties.find(query).limit(limit).to_list(limit)
    return [Property(**strip_id(d)) for d in docs]

@api_router.get("/properties/{id_or_slug}", response_model=Property)
async def get_property(id_or_slug: str):
    doc = await db.properties.find_one({"$or": [{"id": id_or_slug}, {"slug": id_or_slug}]})
    if not doc:
        raise HTTPException(status_code=404, detail="Property not found")
    return Property(**strip_id(doc))

@api_router.post("/properties", response_model=Property)
async def create_property(payload: PropertyCreate):
    pid = str(uuid.uuid4())
    slug = slugify(payload.title, pid)
    prop = Property(id=pid, slug=slug, **payload.dict())
    await db.properties.insert_one(prop.dict())
    return prop

@api_router.get("/reels", response_model=List[Reel])
async def list_reels(limit: int = 50):
    docs = await db.reels.find().limit(limit).to_list(limit)
    return [Reel(**strip_id(d)) for d in docs]

@api_router.post("/reels", response_model=Reel)
async def create_reel(payload: ReelCreate):
    reel = Reel(**payload.dict())
    await db.reels.insert_one(reel.dict())
    return reel

@api_router.post("/reels/{id}/like")
async def like_reel(id: str):
    res = await db.reels.update_one({"id": id}, {"$inc": {"likes": 1}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Reel not found")
    return {"ok": True}

@api_router.post("/inquiries", response_model=Inquiry)
async def create_inquiry(payload: InquiryCreate):
    inq = Inquiry(**payload.dict())
    await db.inquiries.insert_one(inq.dict())
    return inq

@api_router.get("/cities")
async def list_cities():
    pipeline = [
        {"$group": {"_id": "$city", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}},
    ]
    rows = await db.properties.aggregate(pipeline).to_list(50)
    return [{"city": r["_id"], "count": r["count"]} for r in rows if r["_id"]]

@api_router.post("/seed")
async def seed_data(force: bool = False):
    existing = await db.properties.count_documents({})
    if existing > 0 and not force:
        return {"seeded": False, "count": existing}
    if force:
        await db.properties.delete_many({})
        await db.reels.delete_many({})
        await db.reviews.delete_many({})
    from seed import PROPERTIES, REELS
    await db.properties.insert_many([p.copy() for p in PROPERTIES])
    await db.reels.insert_many([r.copy() for r in REELS])
    # seed reviews if empty
    if await db.reviews.count_documents({}) == 0:
        from seed import SEED_REVIEWS
        await db.reviews.insert_many([r.copy() for r in SEED_REVIEWS])
    return {"seeded": True, "properties": len(PROPERTIES), "reels": len(REELS)}

# ---------- LEADS (price reveal gate) ----------
@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.dict())
    await db.leads.insert_one(lead.dict())
    return lead

# ---------- REVIEWS ----------
@api_router.get("/reviews", response_model=List[Review])
async def list_reviews(limit: int = 30):
    docs = await db.reviews.find().sort("createdAt", -1).limit(limit).to_list(limit)
    return [Review(**strip_id(d)) for d in docs]

@api_router.post("/reviews", response_model=Review)
async def create_review(payload: ReviewCreate):
    rating = max(1, min(5, int(payload.rating)))
    review = Review(**{**payload.dict(), "rating": rating})
    await db.reviews.insert_one(review.dict())
    return review

# ---------- AI CHATBOT ----------
@api_router.post("/chat", response_model=ChatResponse)
async def chat(payload: ChatRequest):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key not configured")
    try:
        from emergentintegrations.llm.chat import LlmChat, UserMessage
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"LLM library missing: {e}")

    # Load recent property context (top 12) so bot can recommend
    props_docs = await db.properties.find().limit(20).to_list(20)
    props_ctx = []
    for p in props_docs:
        props_ctx.append(f"- {p.get('title')} | {p.get('bhk')}BHK | {p.get('city')}/{p.get('locality')} | \u20b9{p.get('price')} ({p.get('listingType')}) | {p.get('areaSqft')} sqft | id:{p.get('slug') or p.get('id')}")
    props_block = "\n".join(props_ctx)

    system = (
        "You are 'Resi', the friendly real-estate concierge for residin.in \u2014 India's next-gen property platform. "
        "You help users buy, rent, and tour homes. Be concise, warm, and specific.\n\n"
        "When suggesting properties, pick from this catalogue and cite the id like [id:slug-xxx] so the app can link it. "
        "Ask clarifying questions if the budget, city, BHK, or purpose isn't clear.\n\n"
        f"CATALOGUE (INR):\n{props_block}\n\n"
        "Never invent listings that aren't in the catalogue."
    )

    chat_client = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=payload.session_id,
        system_message=system,
    ).with_model("openai", "gpt-4o-mini")

    try:
        reply_text = await chat_client.send_message(UserMessage(text=payload.message))
    except Exception as e:
        logger.exception("chat error")
        # Graceful fallback: return a helpful message so the UI stays usable
        err = str(e).lower()
        if "budget" in err:
            reply_text = (
                "I'd love to help, but the AI concierge is temporarily offline "
                "(the platform's LLM budget has run out). In the meantime, try the "
                "search or map view \u2014 or contact residin.in support to top up the key."
            )
        else:
            reply_text = "Sorry, I couldn't reach my brain just now. Please try again in a moment."

    # store history in db
    await db.chat_messages.insert_one({
        "session_id": payload.session_id,
        "user": payload.message,
        "assistant": reply_text,
        "createdAt": datetime.utcnow(),
    })

    return ChatResponse(reply=reply_text, session_id=payload.session_id)

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def on_startup():
    try:
        existing = await db.properties.count_documents({})
        if existing == 0:
            from seed import PROPERTIES, REELS
            await db.properties.insert_many([p.copy() for p in PROPERTIES])
            await db.reels.insert_many([r.copy() for r in REELS])
            logger.info(f"Seeded {len(PROPERTIES)} properties, {len(REELS)} reels")
        if await db.reviews.count_documents({}) == 0:
            from seed import SEED_REVIEWS
            await db.reviews.insert_many([r.copy() for r in SEED_REVIEWS])
            logger.info(f"Seeded {len(SEED_REVIEWS)} reviews")
    except Exception as e:
        logger.error(f"Startup seed failed: {e}")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
