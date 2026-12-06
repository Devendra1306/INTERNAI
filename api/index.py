import os
import sys

# Add backend directory to Python path so `app.*` imports resolve on Vercel
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "backend"))

from app.main import app  # noqa: E402, F401
