import uuid
from openai import OpenAI
from app.core.config import OPENAI_API_KEY

client = OpenAI(api_key=OPENAI_API_KEY)

story_sessions = {}

def start_story(theme: str):
    session_id = str(uuid.uuid4())

    messages = [
        {"role":"system","content":"You are a creative story writer."},
        {"role":"user","content": f"Start a story about {theme}."}
    ]

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages
    )

    story_text = response.choices[0].message.content

    story_sessions[session_id] = messages + [
        {"role": "assistant", "content":story_text}
    ]

    return session_id, story_text

def continue_story(session_id: str, user_input: str):
    if session_id not in story_sessions:
        raise ValueError("Session not found")
    
    messages = story_sessions[session_id]

    messages.append({"role": "user", "content": user_input})

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages
    )

    story_text = response.choices[0].message.content

    messages.append({"role": "assistant", "content": story_text})

    return story_text