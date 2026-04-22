from datetime import date
from typing import Optional, List
from uuid import UUID
from sqlmodel import SQLModel, Field, Relationship

class PatientBase(SQLModel):
    policy_number: Optional[str] = None
    birth_date: Optional[date] = None

class Patient(PatientBase, table=True):
    id: UUID = Field(foreign_key="user.id", primary_key=True)
    insurer_id: Optional[UUID] = Field(default=None, foreign_key="insurer.id")

    user: "User" = Relationship(back_populates="patient_profile")
    insurer: Optional["Insurer"] = Relationship(back_populates="patients")
    appointments: List["Appointment"] = Relationship(back_populates="patient")
    medical_records: List["MedicalRecord"] = Relationship(back_populates="patient")
