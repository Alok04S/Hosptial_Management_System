from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class SymptomData(BaseModel):
    text: str

@app.post("/analyze")
async def analyze_symptoms(data: SymptomData):
    # This is where your NLP model will eventually live
    user_input = data.text.lower()
    
    # Mock Logic for testing the bridge
    specialty = "General Physician"
    if "heart" in user_input or "chest" in user_input:
        specialty = "Cardiologist"
    elif "skin" in user_input or "rash" in user_input:
        specialty = "Dermatologist"
        
    return {
        "status": "success",
        "detected_specialty": specialty,
        "ai_confidence": 0.85
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)