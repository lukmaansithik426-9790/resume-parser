from fpdf import FPDF

class PDF(FPDF):
    def header(self):
        self.set_font('Arial', 'B', 15)
        # Title
        self.cell(0, 10, 'Project Abstract', 0, 1, 'C')
        self.ln(10)

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.cell(0, 10, 'Page ' + str(self.page_no()), 0, 0, 'C')

def create_pdf(filename):
    pdf = PDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)

    text = """
Title: AI-Powered Intelligent Resume Parser and Candidate Ranking System

Abstract:
In the modern recruitment landscape, Human Resource (HR) departments are often overwhelmed by the sheer volume of job applications, making manual screening a time-consuming and error-prone process. This project presents an "AI-Powered Intelligent Resume Parser and Candidate Ranking System" designed to automate and optimize the initial screening phase of recruitment.

The proposed system utilizes Natural Language Processing (NLP) and Machine Learning techniques to analyze resumes and match them against specific job descriptions. Built using a modern tech stack, the application features a responsive frontend developed with React.js and a robust backend powered by Python's FastAPI.

Key functionalities include:
1. Document Parsing: Automated extraction of text from resumes in various formats (PDF, DOCX) using specialized libraries.
2. Intelligent Matching: Implementation of TF-IDF (Term Frequency-Inverse Document Frequency) vectorization to convert textual data into numerical vectors.
3. Candidate Ranking: Utilization of Cosine Similarity algorithms to mathematically calculate the relevance of each resume to the provided job description.
4. Skill Extraction: Heuristic-based analysis to identify and highlight key technical skills present in the candidate's profile.

The system provides a user-friendly "glassmorphism" interface where recruiters can upload bulk resumes and input job requirements. The AI engine then processes these inputs to generate a ranked list of candidates with a percentage-based match score, significantly reducing the time required for candidate shortlisting. This solution ensures a fair, objective, and efficient screening process, allowing HR professionals to focus on high-potential candidates.

Keywords: Artificial Intelligence, Resume Parsing, TF-IDF, Cosine Similarity, NLP, React, FastAPI, Recruitment Automation.
"""
    # Fix encoding issues by replacing smart quotes or non-latin1 chars if any (though here text is simple)
    # Using multi-cell for text wrapping
    pdf.multi_cell(0, 10, text.strip())
    
    pdf.output(filename)

if __name__ == "__main__":
    create_pdf("project_abstract.pdf")
    print("PDF Generated successfully: project_abstract.pdf")
