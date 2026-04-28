from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4
from sqlmodel import SQLModel, Field, Relationship

class MedicalRecordBase(SQLModel):
    diagnosis: Optional[str] = None
    treatment: Optional[str] = None
    notes: Optional[str] = None

class MedicalRecord(MedicalRecordBase, table=True):
    id: Optional[UUID] = Field(default_factory=uuid4, primary_key=True)
    appointment_id: UUID = Field(foreign_key="appointment.id", unique=True)
    patient_id: UUID = Field(foreign_key="patient.id")
    doctor_id: UUID = Field(foreign_key="doctor.id")
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    appointment: "Appointment" = Relationship(back_populates="medical_record")
    patient: "Patient" = Relationship(back_populates="medical_records")
    doctor: "Doctor" = Relationship(back_populates="medical_records")
