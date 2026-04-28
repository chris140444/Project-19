from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4
from sqlmodel import SQLModel, Field, Relationship
from enum import Enum

class UserRole(str, Enum):
    DOCTOR = "doctor"
    PATIENT = "patient"
    INSURER = "insurer"
    ADMIN = "admin"

class UserBase(SQLModel):
    email: str = Field(unique=True, index=True)
    full_name: str
    role: UserRole
    is_active: bool = True

class User(UserBase, table=True):
    id: Optional[UUID] = Field(default_factory=uuid4, primary_key=True)
    hashed_password: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    doctor_profile: Optional["Doctor"] = Relationship(back_populates="user")
    patient_profile: Optional["Patient"] = Relationship(back_populates="user")
