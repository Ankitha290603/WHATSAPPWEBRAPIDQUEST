# app/utils.py
import json
import os
from .crud import insert_message, update_status

def process_payload_file(filepath):
    with open(filepath, 'r') as f:
        data = json.load(f)

    if 'messages' in data:
        for msg in data['messages']:
            message = {
                "id": msg["id"],
                "wa_id": data["contacts"][0]["wa_id"],
                "timestamp": msg["timestamp"],
                "text": msg.get("text", {}).get("body", ""),
                "status": "sent",
                "sender": msg.get("from")
            }
            insert_message(message)

    elif 'statuses' in data:
        for status in data['statuses']:
            message_id = status["id"]
            update_status(message_id, status["status"])
