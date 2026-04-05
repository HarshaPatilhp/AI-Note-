from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class SummaryRequest(BaseModel):
    text: Optional[str] = None
    language: str = "English"
    length_ratio: float = 0.5  # 0.2 (short), 0.5 (medium), 0.8 (detailed)

class SummaryResponse(BaseModel):
    short_summary: str
    medium_summary: str
    detailed_summary: str
    bullet_points: List[str]
    keywords: List[str]
    highlighted_text: Optional[str] = None
    original_text: str

class SummaryHistoryModel(BaseModel):
    id: Optional[str] = None
    user_id: str
    original_text: str
    summary_data: SummaryResponse
    created_at: datetime = datetime.now()
