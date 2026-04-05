from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional, List
import os
import json
from datetime import datetime

# Local imports
from database import get_db, summaries_collection, users_collection
from models.summary import SummaryRequest, SummaryResponse
from models.user import UserCreate, UserLogin, Token
from services.ai_service import AIService
from utils.pdf_utils import PDFUtils
from utils.auth_utils import get_password_hash, verify_password, create_access_token

app = FastAPI(title="AI Note Summarizer API")

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In development, allow all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to AI Note Summarization API!"}

@app.post("/signup", response_model=dict)
async def signup(user_in: UserCreate):
    existing = await users_collection.find_one({"email": user_in.email})
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")
    
    user_dict = {
        "email": user_in.email,
        "hashed_password": get_password_hash(user_in.password),
        "created_at": datetime.now()
    }
    await users_collection.insert_one(user_dict)
    return {"message": "User created successfully"}

@app.post("/login", response_model=Token)
async def login(user_in: UserLogin):
    user = await users_collection.find_one({"email": user_in.email})
    if not user or not verify_password(user_in.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(data={"sub": user["email"]})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/summarize", response_model=SummaryResponse)
async def summarize(
    text: Optional[str] = Form(None),
    file: Optional[UploadFile] = File(None),
    language: str = Form("English"),
    length_ratio: float = Form(0.5)
):
    """
    Main summarization endpoint: 
    - Takes text OR PDF file.
    - Process with Gemini.
    - Store result in Mongo (TBD: with userId).
    """
    
    extracted_text = ""
    
    # 1. Input Processing
    if file:
        if file.content_type != "application/pdf":
            raise HTTPException(status_code=400, detail="Only PDF files are supported.")
        
        file_content = await file.read()
        try:
            extracted_text = PDFUtils.extract_text(file_content)
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"PDF Extraction failed: {e}")
    elif text:
        extracted_text = text
    else:
        raise HTTPException(status_code=400, detail="Empty input. Please provide text or a PDF.")

    if not extracted_text or len(extracted_text.strip()) < 10:
        raise HTTPException(status_code=400, detail="Provided text is too short to summarize.")

    # Clean text
    clean_text = PDFUtils.clean_text(extracted_text)

    # 2. AI Processing
    try:
        # Request summaries from AIService
        summary_result = await AIService.summarize_text(clean_text, length_ratio, language)

        # 3. Add original text and highlights if missing
        response_data = {
            "short_summary": summary_result.get("short_summary", "Summary not generated."),
            "medium_summary": summary_result.get("medium_summary", ""),
            "detailed_summary": summary_result.get("detailed_summary", ""),
            "bullet_points": summary_result.get("bullet_points", []),
            "keywords": summary_result.get("keywords", []),
            "highlighted_text": None, # Future work: implement sentence highlighting
            "original_text": clean_text
        }

        # 4. Save to MongoDB (optional: with user_id)
        # For now, save as anonymous
        await summaries_collection.insert_one({
            "original_text": clean_text,
            "summary_data": response_data,
            "created_at": datetime.now(),
            "user_id": "anonymous"
        })

        return response_data
    except Exception as e:
        print(f"Summarization error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
