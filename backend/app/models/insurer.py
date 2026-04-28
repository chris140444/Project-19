from typing import Optional, List
from uuid import UUID
from sqlmodel import SQLModel, Field, Relationship

class InsurerBase(SQLModel):
    name: str

class Insurer(InsurerBase, table=True):
    id: Optional[UUID] = Field(default=None, primary_key=True)
    api_key: Optional[str] = None

    doctors: List["Doctor"] = Relationship(back_populates="insurer")
    patients: List["Patient"] = Relationship(back_populates="insurer")
