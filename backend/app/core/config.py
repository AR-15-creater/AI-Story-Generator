import os 
from dotenv import load_dotenv
from pathlib import Path

load_dotenv()
env_path=Path(__file__).resolve().parent.parent.parent / ".env"

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")