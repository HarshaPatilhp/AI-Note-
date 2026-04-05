import io
import PyPDF2
from typing import Optional

class PDFUtils:
    @staticmethod
    def extract_text(file_content: bytes) -> str:
        """
        Extracts text from PDF file content.
        """
        try:
            pdf_reader = PyPDF2.PdfReader(io.BytesIO(file_content))
            full_text = ""
            for page in pdf_reader.pages:
                page_text = page.extract_text()
                if page_text:
                    full_text += page_text + "\n"
            return full_text
        except Exception as e:
            print(f"Error extracting PDF: {e}")
            raise Exception("Invalid PDF file or extraction failure.")

    @staticmethod
    def clean_text(text: str) -> str:
        """
        Cleaning some noise, extra spaces, etc.
        """
        # Basic cleaning
        text = text.replace("\r", "\n")
        text = "\n".join([line.strip() for line in text.split("\n") if line.strip() != ""])
        return text
        # More advanced: remove symbols, extra whitespace
