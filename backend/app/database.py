import os
from pymongo import MongoClient
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Get Mongo URI
mongo_uri = os.getenv("MONGO_URI")
if not mongo_uri:
    raise ValueError("MONGO_URI not set in .env")

# Create MongoDB client
client = MongoClient(mongo_uri)
db = client["whatsapp_clone"]  # database name

