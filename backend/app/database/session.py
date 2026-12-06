import logging
from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings

logger = logging.getLogger(__name__)

db_client: AsyncIOMotorClient = None


async def connect_to_mongo():
    global db_client
    logger.info("Connecting to MongoDB...")
    db_client = AsyncIOMotorClient(settings.mongodb_uri)
    logger.info("Connected to MongoDB.")


async def close_mongo_connection():
    global db_client
    if db_client:
        db_client.close()
        logger.info("MongoDB connection closed.")


def get_database():
    global db_client
    if db_client is None:
        db_client = AsyncIOMotorClient(settings.mongodb_uri)
    return db_client[settings.mongodb_db_name]
