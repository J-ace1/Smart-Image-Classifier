"""Configuration loaded from environment variables (see .env.example)."""
import os
from datetime import timedelta
from urllib.parse import quote_plus

from dotenv import load_dotenv

load_dotenv()


class Config:
    SECRET_KEY = os.environ.get(
        "SECRET_KEY",
        "development-secret-key-change-before-deployment-0123456789",
    )
    JWT_SECRET_KEY = os.environ.get(
        "JWT_SECRET_KEY",
        "development-jwt-secret-key-change-before-deployment-987654321",
    )
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(minutes=int(os.environ.get("JWT_EXPIRES_MINUTES", "60")))

    db_user = os.environ.get("DB_USER")
    db_password = os.environ.get("DB_PASSWORD")
    if db_user and db_password:
        SQLALCHEMY_DATABASE_URI = (
            f"mysql+pymysql://{quote_plus(db_user)}:{quote_plus(db_password)}"
            f"@{os.environ.get('DB_HOST', 'localhost')}:{os.environ.get('DB_PORT', '3306')}"
            f"/{os.environ.get('DB_NAME', 'health_monitoring_system')}?charset=utf8mb4"
        )
    else:
        database_path = os.path.abspath(os.environ.get("DATABASE_PATH", "database.db"))
        SQLALCHEMY_DATABASE_URI = "sqlite:///" + database_path
    SQLALCHEMY_ENGINE_OPTIONS = {"pool_pre_ping": True, "pool_recycle": 280}
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Origins allowed to call the API from a browser (comma separated)
    CORS_ORIGINS = [o.strip() for o in os.environ.get(
        "CORS_ORIGINS", "http://127.0.0.1:5500,http://localhost:5500,http://localhost:8000"
    ).split(",") if o.strip()]

    MAX_CONTENT_LENGTH = 1024 * 1024  # reject request bodies over 1 MB