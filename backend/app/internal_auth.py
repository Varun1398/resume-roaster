from dotenv import load_dotenv
import os
from fastapi import Header, HTTPException, status
import secrets

load_dotenv()

INTERNAL_API_KEY = os.getenv("INTERNAL_API_KEY")


def validateInternalApiKey(x_internal_api_key: str | None = Header(default=None)):
    if not INTERNAL_API_KEY or not x_internal_api_key:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED)
    if not secrets.compare_digest(
        INTERNAL_API_KEY.encode("utf-8"), x_internal_api_key.encode("utf-8")
    ):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED)
