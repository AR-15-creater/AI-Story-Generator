from pydantic import BaseModel
from typing import List

class StartStoryRequest(BaseModel):
    theme: str

class ContinueStoryRequest(BaseModel):
    session_id: str
    user_input: str

class StoryResponse(BaseModel):
    session_id: str
    story: str