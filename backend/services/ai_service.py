import os
import google.generativeai as genai
from typing import List, Dict, Any, Optional
import json
import re

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-1.5-flash")

class AIService:
    @staticmethod
    async def summarize_text(text: str, length_ratio: float = 0.5, language: str = "English") -> Dict[str, Any]:
        """
        Summarizes the text using Gemini API with structure:
        - short_summary
        - medium_summary
        - detailed_summary
        - bullet_points
        - keywords
        """
        
        # Simple chunking for very long text
        max_length = 30000 # Gemini 1.5 has high limit, but chunking is safer
        if len(text) > max_length:
            text = text[:max_length] # For now, just truncate to keep it simple but safe
        
        prompt = (
            f"Please analyze and summarize the following text in {language}.\n"
            f"Format the output as a JSON object with the following fields: "
            f"short_summary (one sentence), medium_summary (a paragraph), "
            f"detailed_summary (comprehensive description with context), "
            f"bullet_points (list of 5-10 key points), "
            f"keywords (list of 5-10 important terms).\n\n"
            f"Text to summarize:\n{text[:10000]}" # Limit to truncate if too long
        )
        
        try:
            response = await model.generate_content_async(prompt)
            # Find the JSON block in the response text
            content_text = response.text
            json_match = re.search(r"\{.*\}", content_text, re.DOTALL)
            if json_match:
                result = json.loads(json_match.group(0))
                return result
            else:
                # If JSON parsing fails, fall back to simple text extraction or structured placeholders
                return AIService._mock_failure_recovery(content_text)
        except Exception as e:
            print(f"Error calling AI: {e}")
            raise Exception(f"AI Service Failure: {e}")

    @staticmethod
    def _mock_failure_recovery(text: str) -> Dict[str, Any]:
        # Basic recovery if JSON isn't returned
        return {
            "short_summary": "Summary could not be formatted correctly by AI.",
            "medium_summary": text[:200] + "...",
            "detailed_summary": text[:500] + "...",
            "bullet_points": ["Error parsing AI response"],
            "keywords": ["Error", "AI", "Processing"]
        }

    @staticmethod
    async def extract_keywords_and_highlights(text: str) -> List[str]:
        # Optional helper to find important sentences
        prompt = f"Identify the 3 most important sentences in this text:\n{text[:5000]}"
        try:
            response = await model.generate_content_async(prompt)
            return response.text.split("\n")
        except:
            return []
