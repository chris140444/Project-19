from typing import Optional, List
from uuid import UUID
from sqlmodel import SQLModel, Field, Relationship
from decimal import Decimal

class DoctorBase(SQLModel):
    specialty: str
    license_number: str
    bio: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    address: Optional[str] = None
    price_per_consultation: Decimal = Field(default=0, max_digits=10, decimal_places=2)
    is_available: bool = True

class Doctor(DoctorBase, table=True):
    id: UUID = Field(foreign_key="user.id", primary_key=True)
    insurer_id: Optional[UUID] = Field(default=None, foreign_key="insurer.id")

    user: "User" = Relationship(back_populates="doctor_profile")
    insurer: Optional["Insurer"] = Relationship(back_populates="doctors")
    appointments: List["Appointment"] = Relationship(back_populates="doctor")
    medical_records: List["MedicalRecord"] = Relationship(back_populates="doctor")
