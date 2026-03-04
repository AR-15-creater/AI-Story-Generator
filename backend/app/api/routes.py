from fastapi import APIRouter, HTTPException
from app.models.story_models import(
    StartStoryRequest,
    ContinueStoryRequest,
    StoryResponse,
)

from app.services.story_service import start_story, continue_story

router = APIRouter()

@router.post("/story/start", response_model=StoryResponse)
def start_story_route(request: StartStoryRequest):
    session_id, story = start_story(request.theme)
    return StoryResponse(session_id=session_id, story=story)

@router.post("/story/continue", response_model=StoryResponse)
def continue_story_route(request: ContinueStoryRequest):
    try:
        story = continue_story(request.session_id,request.user_input)
        return StoryResponse(session_id=request.session_id, story=story)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))