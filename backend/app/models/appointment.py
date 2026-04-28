from datetime import datetime
from typing import Optional
from uuid import UUID, uuid4
from sqlmodel import SQLModel, Field, Relationship
from enum import Enum

class AppointmentStatus(str, Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"

class PaymentStatus(str, Enum):
    UNPAID = "unpaid"
    PAID = "paid"

class AppointmentBase(SQLModel):
    start_time: datetime
    end_time: datetime
    status: AppointmentStatus = AppointmentStatus.PENDING
    payment_status: PaymentStatus = PaymentStatus.UNPAID
    payment_id: Optional[str] = None

class Appointment(AppointmentBase, table=True):
    id: Optional[UUID] = Field(default_factory=uuid4, primary_key=True)
    doctor_id: UUID = Field(foreign_key="doctor.id")
    patient_id: UUID = Field(foreign_key="patient.id")

    doctor: "Doctor" = Relationship(back_populates="appointments")
    patient: "Patient" = Relationship(back_populates="appointments")
    medical_record: Optional["MedicalRecord"] = Relationship(back_populates="appointment")
