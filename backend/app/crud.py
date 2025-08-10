# app/crud.py
from .database import collection

def insert_message(msg_data):
    collection.insert_one(msg_data)

def update_status(message_id, new_status):
    collection.update_one(
        {"id": message_id},
        {"$set": {"status": new_status}}
    )

def get_all_conversations():
    return collection.aggregate([
        {"$group": {
            "_id": "$wa_id",
            "messages": {"$push": "$$ROOT"}
        }}
    ])

def get_chat_by_wa_id(wa_id):
    return list(collection.find({"wa_id": wa_id}))
