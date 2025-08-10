# app/models.py
from pydantic import BaseModel
from typing import Optional, List

class Message(BaseModel):
    id: str
    wa_id: str
    timestamp: str
    text: str
    status: str
    sender: str
