from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import shutil
import os
import uuid
from .parser import extract_text_from_file
from .matcher import rank_candidates

app = FastAPI(title="Resume Matcher AI")

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify localhosts
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

class JobDescription(BaseModel):
    description: str
    resume_files: List[str]

class MatchResult(BaseModel):
    name: str
    score: float
    skills: List[str]
    suggestions: List[str] = []

@app.get("/")
def home():
    return {"message": "Resume Matcher AI API is running"}

@app.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    try:
        file_ext = file.filename.split(".")[-1].lower()
        if file_ext not in ["pdf", "docx"]:
            raise HTTPException(status_code=400, detail="Only PDF and DOCX supported")
        
        file_id = str(uuid.uuid4())
        file_path = os.path.join(UPLOAD_DIR, f"{file_id}_{file.filename}")
        
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        return {"filename": file.filename, "file_path": file_path}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/match", response_model=List[MatchResult])
async def match_resumes(job: JobDescription):
    try:
        # job.resume_files contains file_paths of uploaded resumes
        # In a real app, you might store these in a DB. 
        # Here we expect the frontend to pass back the file_paths or IDs it got from upload.
        # But for simplicity, we will just scan the uploads folder or expect valid paths.
        
        # NOTE: For this MVP, we'll assume the client sends a list of filenames/paths 
        # that were previously uploaded. 
        
        results = rank_candidates(job.description, job.resume_files)
        return results
    except Exception as e:
        print(f"Error matching: {e}")
        raise HTTPException(status_code=500, detail=str(e))
