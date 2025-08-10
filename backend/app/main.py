from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.database import db
import json
from bson import ObjectId
from datetime import datetime

app = FastAPI(title="WhatsApp Clone Backend", version="0.1.0")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root route
@app.get("/")
def root():
    return {"message": "WhatsApp Clone Backend running"}

# Upload JSON payload and insert into MongoDB
@app.post("/upload-payload/")
async def upload_payload(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        data = json.loads(contents.decode("utf-8"))

        if isinstance(data, list):
            result = db.chats.insert_many(data)
            return {"status": "success", "inserted_count": len(result.inserted_ids)}
        else:
            result = db.chats.insert_one(data)
            return {"status": "success", "inserted_count": 1}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Get all chats
@app.get("/chats/")
def get_chats():
    chats = list(db.chats.find({}, {"_id": 1, "last_message": 1, "last_time": 1}))
    for chat in chats:
        chat["_id"] = str(chat["_id"])
    return chats

# Get messages for a specific wa_id
@app.get("/chat/{wa_id}")
def get_chat(wa_id: str):
    messages = list(db.messages.find({"wa_id": wa_id}))
    for msg in messages:
        msg["_id"] = str(msg["_id"])
    return messages

# Send a message
@app.post("/send-message/")
def send_message(payload: dict):
    try:
        payload["timestamp"] = datetime.utcnow()
        result = db.messages.insert_one(payload)
        return {"status": "success", "inserted_id": str(result.inserted_id)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
