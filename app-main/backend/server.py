from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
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
import bcrypt
import jwt
from passlib.context import CryptContext


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security setup
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()
SECRET_KEY = os.environ.get("SECRET_KEY", "your-secret-key-here")
ALGORITHM = "HS256"

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Authentication Models
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    password_hash: str
    role: str  # "student", "alumni", "admin"
    first_name: str
    last_name: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    is_active: bool = True

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    role: str
    first_name: str
    last_name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: dict

class TokenData(BaseModel):
    email: Optional[str] = None
    role: Optional[str] = None

# Job Models
class Job(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    company: str
    location: str
    type: str  # "Full-time", "Part-time", "Contract", "Internship"
    remote: bool = False
    salary: str
    posted_by: str  # User ID
    posted_by_name: str  # User name for display
    posted_date: datetime = Field(default_factory=datetime.utcnow)
    applicants: int = 0
    description: str
    requirements: List[str] = []
    benefits: List[str] = []
    tags: List[str] = []
    urgency: str = "medium"  # "high", "medium", "low"
    company_logo: Optional[str] = None
    featured: bool = False
    is_active: bool = True

class JobCreate(BaseModel):
    title: str
    company: str
    location: str
    type: str
    remote: bool = False
    salary: str
    description: str
    requirements: List[str] = []
    benefits: List[str] = []
    tags: List[str] = []
    urgency: str = "medium"
    company_logo: Optional[str] = None
    featured: bool = False

# Event Models
class Event(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    date: str  # YYYY-MM-DD format
    time: str
    location: str
    category: str
    attendees: int = 0
    maxCapacity: int
    price: str
    image: str
    organizer: str
    featured: bool = False
    tags: List[str] = []
    created_by: str  # User ID
    created_by_name: str  # User name for display
    created_at: datetime = Field(default_factory=datetime.utcnow)
    is_active: bool = True

class EventCreate(BaseModel):
    title: str
    description: str
    date: str
    time: str
    location: str
    category: str
    maxCapacity: int
    price: str
    image: str
    organizer: str
    featured: bool = False
    tags: List[str] = []

# Authentication utility functions
def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + datetime.timedelta(hours=24)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_user_by_email(email: str) -> Optional[User]:
    user_data = await db.users.find_one({"email": email})
    if user_data:
        return User(**user_data)
    return None

async def authenticate_user(email: str, password: str) -> Optional[User]:
    user = await get_user_by_email(email)
    if not user:
        return None
    if not verify_password(password, user.password_hash):
        return None
    return user

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
        token_data = TokenData(email=email)
    except jwt.PyJWTError:
        raise credentials_exception
    
    user = await get_user_by_email(email=token_data.email)
    if user is None:
        raise credentials_exception
    return user

def require_role(required_role: str):
    def role_checker(current_user: User = Depends(get_current_user)):
        if current_user.role != required_role:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not enough permissions"
            )
        return current_user
    return role_checker

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Authentication endpoints
@api_router.post("/auth/register", response_model=Token)
async def register(user_data: UserCreate):
    # Check if user already exists
    existing_user = await get_user_by_email(user_data.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Validate role
    if user_data.role not in ["student", "alumni"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid role. Only 'student' and 'alumni' roles are allowed for registration"
        )
    
    # Create new user
    password_hash = get_password_hash(user_data.password)
    user = User(
        email=user_data.email,
        password_hash=password_hash,
        role=user_data.role,
        first_name=user_data.first_name,
        last_name=user_data.last_name
    )
    
    # Save to database
    await db.users.insert_one(user.dict())
    
    # Create access token
    access_token = create_access_token(data={"sub": user.email, "role": user.role})
    
    return Token(
        access_token=access_token,
        token_type="bearer",
        user={
            "id": user.id,
            "email": user.email,
            "role": user.role,
            "first_name": user.first_name,
            "last_name": user.last_name
        }
    )

@api_router.post("/auth/login", response_model=Token)
async def login(user_credentials: UserLogin):
    user = await authenticate_user(user_credentials.email, user_credentials.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user"
        )
    
    access_token = create_access_token(data={"sub": user.email, "role": user.role})
    
    return Token(
        access_token=access_token,
        token_type="bearer",
        user={
            "id": user.id,
            "email": user.email,
            "role": user.role,
            "first_name": user.first_name,
            "last_name": user.last_name
        }
    )

@api_router.get("/auth/me")
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "email": current_user.email,
        "role": current_user.role,
        "first_name": current_user.first_name,
        "last_name": current_user.last_name,
        "created_at": current_user.created_at
    }

# Job endpoints
@api_router.get("/jobs", response_model=List[Job])
async def get_jobs():
    """Get all active job postings"""
    jobs = await db.jobs.find({"is_active": True}).sort("posted_date", -1).to_list(1000)
    return [Job(**job) for job in jobs]

@api_router.post("/jobs", response_model=Job)
async def create_job(job_data: JobCreate, current_user: User = Depends(require_role("alumni"))):
    """Create a new job posting (Alumni only)"""
    # Create job with user information
    job = Job(
        title=job_data.title,
        company=job_data.company,
        location=job_data.location,
        type=job_data.type,
        remote=job_data.remote,
        salary=job_data.salary,
        posted_by=current_user.id,
        posted_by_name=f"{current_user.first_name} {current_user.last_name}",
        description=job_data.description,
        requirements=job_data.requirements,
        benefits=job_data.benefits,
        tags=job_data.tags,
        urgency=job_data.urgency,
        company_logo=job_data.company_logo,
        featured=job_data.featured
    )
    
    # Save to database
    await db.jobs.insert_one(job.dict())
    
    return job

@api_router.get("/jobs/my", response_model=List[Job])
async def get_my_jobs(current_user: User = Depends(require_role("alumni"))):
    """Get jobs posted by current user (Alumni only)"""
    jobs = await db.jobs.find({"posted_by": current_user.id}).sort("posted_date", -1).to_list(1000)
    return [Job(**job) for job in jobs]

@api_router.put("/jobs/{job_id}", response_model=Job)
async def update_job(job_id: str, job_data: JobCreate, current_user: User = Depends(require_role("alumni"))):
    """Update a job posting (Alumni only, own jobs)"""
    # Check if job exists and belongs to user
    existing_job = await db.jobs.find_one({"id": job_id, "posted_by": current_user.id})
    if not existing_job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found or you don't have permission to edit it"
        )
    
    # Update job
    updated_job = Job(
        id=job_id,
        title=job_data.title,
        company=job_data.company,
        location=job_data.location,
        type=job_data.type,
        remote=job_data.remote,
        salary=job_data.salary,
        posted_by=current_user.id,
        posted_by_name=f"{current_user.first_name} {current_user.last_name}",
        posted_date=existing_job["posted_date"],
        applicants=existing_job["applicants"],
        description=job_data.description,
        requirements=job_data.requirements,
        benefits=job_data.benefits,
        tags=job_data.tags,
        urgency=job_data.urgency,
        company_logo=job_data.company_logo,
        featured=job_data.featured,
        is_active=existing_job["is_active"]
    )
    
    await db.jobs.update_one({"id": job_id}, {"$set": updated_job.dict()})
    
    return updated_job

@api_router.delete("/jobs/{job_id}")
async def delete_job(job_id: str, current_user: User = Depends(require_role("alumni"))):
    """Delete a job posting (Alumni only, own jobs)"""
    # Check if job exists and belongs to user
    existing_job = await db.jobs.find_one({"id": job_id, "posted_by": current_user.id})
    if not existing_job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found or you don't have permission to delete it"
        )
    
    # Soft delete by setting is_active to False
    await db.jobs.update_one({"id": job_id}, {"$set": {"is_active": False}})
    
    return {"message": "Job deleted successfully"}

# Event endpoints
@api_router.get("/events", response_model=List[Event])
async def get_events():
    """Get all active events"""
    events = await db.events.find({"is_active": True}).sort("date", 1).to_list(1000)
    return [Event(**event) for event in events]

@api_router.post("/events", response_model=Event)
async def create_event(event_data: EventCreate, current_user: User = Depends(require_role("admin"))):
    """Create a new event (Admin only)"""
    # Create event with user information
    event = Event(
        title=event_data.title,
        description=event_data.description,
        date=event_data.date,
        time=event_data.time,
        location=event_data.location,
        category=event_data.category,
        maxCapacity=event_data.maxCapacity,
        price=event_data.price,
        image=event_data.image,
        organizer=event_data.organizer,
        featured=event_data.featured,
        tags=event_data.tags,
        created_by=current_user.id,
        created_by_name=f"{current_user.first_name} {current_user.last_name}"
    )
    
    # Save to database
    await db.events.insert_one(event.dict())
    
    return event

@api_router.get("/events/my", response_model=List[Event])
async def get_my_events(current_user: User = Depends(require_role("admin"))):
    """Get events created by current user (Admin only)"""
    events = await db.events.find({"created_by": current_user.id}).sort("created_at", -1).to_list(1000)
    return [Event(**event) for event in events]

@api_router.put("/events/{event_id}", response_model=Event)
async def update_event(event_id: str, event_data: EventCreate, current_user: User = Depends(require_role("admin"))):
    """Update an event (Admin only)"""
    # Check if event exists
    existing_event = await db.events.find_one({"id": event_id})
    if not existing_event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )
    
    # Update event
    updated_event = Event(
        id=event_id,
        title=event_data.title,
        description=event_data.description,
        date=event_data.date,
        time=event_data.time,
        location=event_data.location,
        category=event_data.category,
        attendees=existing_event["attendees"],
        maxCapacity=event_data.maxCapacity,
        price=event_data.price,
        image=event_data.image,
        organizer=event_data.organizer,
        featured=event_data.featured,
        tags=event_data.tags,
        created_by=existing_event["created_by"],
        created_by_name=existing_event["created_by_name"],
        created_at=existing_event["created_at"],
        is_active=existing_event["is_active"]
    )
    
    await db.events.update_one({"id": event_id}, {"$set": updated_event.dict()})
    
    return updated_event

@api_router.delete("/events/{event_id}")
async def delete_event(event_id: str, current_user: User = Depends(require_role("admin"))):
    """Delete an event (Admin only)"""
    # Check if event exists
    existing_event = await db.events.find_one({"id": event_id})
    if not existing_event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )
    
    # Soft delete by setting is_active to False
    await db.events.update_one({"id": event_id}, {"$set": {"is_active": False}})
    
    return {"message": "Event deleted successfully"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

async def create_default_admin():
    """Create default admin account if it doesn't exist"""
    admin_email = "admin@alumnilink.com"
    existing_admin = await get_user_by_email(admin_email)
    
    if not existing_admin:
        admin_user = User(
            email=admin_email,
            password_hash=get_password_hash("admin123"),
            role="admin",
            first_name="System",
            last_name="Administrator"
        )
        await db.users.insert_one(admin_user.dict())
        logger.info("Default admin account created")

async def create_demo_users():
    """Create demo users for testing"""
    demo_users = [
        {
            "email": "alumni@example.com",
            "password": "password123",
            "role": "alumni",
            "first_name": "John",
            "last_name": "Doe"
        },
        {
            "email": "student@example.com",
            "password": "password123",
            "role": "student",
            "first_name": "Sarah",
            "last_name": "Wilson"
        }
    ]
    
    for user_data in demo_users:
        existing_user = await get_user_by_email(user_data["email"])
        if not existing_user:
            user = User(
                email=user_data["email"],
                password_hash=get_password_hash(user_data["password"]),
                role=user_data["role"],
                first_name=user_data["first_name"],
                last_name=user_data["last_name"]
            )
            await db.users.insert_one(user.dict())
            logger.info(f"Demo {user_data['role']} account created: {user_data['email']}")

async def create_demo_events():
    """Create demo events for testing"""
    # Check if events already exist
    existing_events = await db.events.find().to_list(1)
    if existing_events:
        return
    
    # Get admin user
    admin_user = await get_user_by_email("admin@alumnilink.com")
    if not admin_user:
        return
    
    demo_events = [
        {
            "title": "Annual Alumni Gala 2024",
            "description": "Join us for an elegant evening of networking, dining, and celebrating our alumni achievements.",
            "date": "2024-12-15",
            "time": "7:00 PM - 11:00 PM",
            "location": "Grand Ballroom, Downtown Hotel",
            "category": "Networking",
            "attendees": 0,
            "maxCapacity": 300,
            "price": "$75",
            "image": "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop",
            "organizer": "Alumni Relations Office",
            "featured": True,
            "tags": ["Gala", "Formal", "Awards", "Networking"],
            "created_by": admin_user.id,
            "created_by_name": f"{admin_user.first_name} {admin_user.last_name}"
        },
        {
            "title": "Tech Industry Networking Mixer",
            "description": "Connect with fellow alumni working in technology. Casual networking with drinks and appetizers.",
            "date": "2024-12-20",
            "time": "6:00 PM - 9:00 PM",
            "location": "Innovation Hub, Silicon Valley",
            "category": "Networking",
            "attendees": 0,
            "maxCapacity": 100,
            "price": "Free",
            "image": "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=300&fit=crop",
            "organizer": "Tech Alumni Chapter",
            "featured": False,
            "tags": ["Tech", "Casual", "Drinks", "Career"],
            "created_by": admin_user.id,
            "created_by_name": f"{admin_user.first_name} {admin_user.last_name}"
        },
        {
            "title": "Career Development Workshop",
            "description": "Learn from industry experts about career advancement, resume building, and interview skills.",
            "date": "2024-12-25",
            "time": "10:00 AM - 4:00 PM",
            "location": "University Conference Center",
            "category": "Professional Development",
            "attendees": 0,
            "maxCapacity": 150,
            "price": "$35",
            "image": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
            "organizer": "Career Services",
            "featured": False,
            "tags": ["Workshop", "Career", "Professional", "Skills"],
            "created_by": admin_user.id,
            "created_by_name": f"{admin_user.first_name} {admin_user.last_name}"
        }
    ]
    
    for event_data in demo_events:
        event = Event(**event_data)
        await db.events.insert_one(event.dict())
        logger.info(f"Demo event created: {event.title}")

@app.on_event("startup")
async def startup_event():
    await create_default_admin()
    await create_demo_users()
    await create_demo_events()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
