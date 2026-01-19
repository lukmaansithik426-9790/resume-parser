import pdfminer.high_level
import docx
import os

def extract_text_from_file(file_path: str) -> str:
    """
    Extracts text from PDF or DOCX files.
    """
    if not os.path.exists(file_path):
        return ""

    file_ext = file_path.split(".")[-1].lower()
    
    try:
        if file_ext == "pdf":
            return extract_text_from_pdf(file_path)
        elif file_ext == "docx":
            return extract_text_from_docx(file_path)
        else:
            return ""
    except Exception as e:
        print(f"Error extracting from {file_path}: {e}")
        return ""

def extract_text_from_pdf(file_path: str) -> str:
    text = pdfminer.high_level.extract_text(file_path)
    return text

def extract_text_from_docx(file_path: str) -> str:
    doc = docx.Document(file_path)
    full_text = []
    for para in doc.paragraphs:
        full_text.append(para.text)
    return "\n".join(full_text)
