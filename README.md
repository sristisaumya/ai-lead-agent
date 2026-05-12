# AI Lead Qualification Agent

## Overview

This project implements an AI lead qualification agent for real estate leads.  
The system collects property requirements, checks property availability and determines whether the lead is Qualified or Not Qualified.

The system supports both API interaction and a simple frontend chat interface.

---

## Features

• Lead intake API  
• Frontend lead form  
• Scripted AI conversation flow  
• Requirement extraction  
• Property availability check  
• Deterministic qualification logic  
• JSON qualification summary  
• Transcript storage  
• Session tracking  

---

## System Flow

Lead Form → Backend API → AI Conversation → Property Check → Qualification Decision → Transcript Storage

---

## API Endpoints

### Create Lead

POST /api/lead

Body:

{
"name":"Sristi Saumya",
"email":"test@gmail.com",
"phone":"914225601"
}

---

### Chat Agent

POST /api/chat

Body:

{
"conversationId":"ID_FROM_LEAD_API",
"message":"Yes"
}

---

## Qualification Rule

Lead is Qualified only if:

• Budget ≥ 30 lakh  
• Matching properties > 0  
• User consent = Yes  

Otherwise lead is marked Not Qualified.

---

## Property Search Integration

System queries realtyassistant.in search structure.

Current implementation simulates property count for assignment demonstration.

Architecture supports real scraping integration if extended.

---

## Storage

Conversation logs stored in:

data/transcripts.json

Each conversation stores:

• User messages  
• Agent responses  
• Qualification status  
• Timestamp  

---

## Frontend

Simple HTML frontend included.

Run system and open:

http://localhost:5000

Flow:

Fill lead form → Start chat → Complete qualification flow.

---

## How to run

Install dependencies:

npm install

Start server:

npm run dev

Open browser:

http://localhost:5000

---

## Assignment Coverage

✔ Lead intake  
✔ Conversation flow  
✔ Requirement extraction  
✔ Property availability check  
✔ Qualification decision  
✔ JSON summary  
✔ Transcript storage  
✔ Prompt templates  
✔ Integration notes  
✔ Frontend chat interface  

---

## Notes

Property count currently simulated.

System design allows real integration with:
https://realtyassistant.in
