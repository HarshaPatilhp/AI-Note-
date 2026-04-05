# AI Note Summarization Agent

This is a full-stack AI project to summarize text and PDF documents using Google Gemini.

## Features
- Paste text manually.
- Upload PDF files.
- High-quality AI-generated summaries (Short, Medium, Detailed).
- Key highlights (bullet points).
- Keywords.
- Adjustable summary length.
- Dark mode toggle.
- Modern React + Tailwind CSS frontend.
- FastAPI backend.

## Local Setup

### Prerequisite: API Keys
1. Create a [Google Gemini API Key](https://aistudio.google.com/app/apikey).
2. Setup a MongoDB instance (atlas or local).

### Backend Setup
1. `cd backend`
2. `pip install -r requirements.txt`
3. Create `.env` from `.env.example` and add your API keys.
4. `python main.py` or `uvicorn main:app --reload`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Deployment
- Deployment is recommended on Vercel (Frontend) and Render/Railway (Backend).
