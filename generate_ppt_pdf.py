from fpdf import FPDF

class PPT(FPDF):
    def header(self):
        self.set_font('Arial', 'I', 8)
        self.set_text_color(128)
        self.cell(0, 10, 'AI-Powered Resume Parser - Project Presentation', 0, 1, 'R')
        self.ln(5)

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.set_text_color(128)
        self.cell(0, 10, 'Page ' + str(self.page_no()), 0, 0, 'C')

    def chapter_title(self, title):
        self.set_font('Arial', 'B', 24)
        self.set_text_color(0, 51, 102) # Dark Blue
        self.cell(0, 20, title, 0, 1, 'L')
        self.ln(5)

    def chapter_body(self, body):
        self.set_font('Arial', '', 14)
        self.set_text_color(0)
        self.multi_cell(0, 10, body)
        self.ln()

    def add_slide(self, title, body):
        self.add_page()
        self.chapter_title(title)
        self.chapter_body(body)

def create_ppt_pdf(filename):
    pdf = PPT(orientation='L', format='A4') # Landscape for PPT
    
    # Slide 1: Title
    pdf.add_page()
    pdf.set_y(80)
    pdf.set_font('Arial', 'B', 36)
    pdf.set_text_color(0, 51, 102)
    pdf.cell(0, 20, 'AI-Powered Intelligent Resume Parser', 0, 1, 'C')
    pdf.set_font('Arial', '', 24)
    pdf.cell(0, 20, 'and Candidate Ranking System', 0, 1, 'C')
    
    # Slide 2: Problem Statement
    pdf.add_slide('Problem Statement', 
    """
    In the modern recruitment landscape:
    
    - HR departments are overwhelmed by the sheer volume of applications.
    - Manual screening is time-consuming and prone to human error.
    - Bias can unconsciously affect candidate selection.
    - High-potential candidates might be missed due to fatigue.
    """)
    
    # Slide 3: Proposed Solution
    pdf.add_slide('Proposed Solution',
    """
    An AI-driven system to automate the initial screening phase:
    
    - Automatically parses resumes (PDF/DOCX).
    - Matches candidates against job descriptions using NLP.
    - Ranks candidates objectively based on relevance.
    - Extracts key skills and highlights them.
    """)
    
    # Slide 4: Technology Stack
    pdf.add_slide('Technology Stack',
    """
    Frontend:
    - React.js (Responsive UI)
    - CSS (Glassmorphism Design)
    
    Backend:
    - Python FastAPI (High-performance API)
    - Spacy & NLTK (Natural Language Processing)
    - Scikit-learn (TF-IDF & Cosine Similarity)
    """)
    
    # Slide 5: Key Features
    pdf.add_slide('Key Features',
    """
    1. Document Parsing: Extracts text from various file formats.
    2. Intelligent Matching: Uses TF-IDF to vectorize text.
    3. Candidate Ranking: Calculates Cosine Similarity for relevance scores.
    4. Skill Extraction: Heuristic analysis to find technical skills.
    5. Analytics Dashboard: Visual representation of candidate data.
    """)
    
    # Slide 6: Conclusion
    pdf.add_slide('Conclusion',
    """
    This project significantly streamlines the recruitment process.
    
    - Reduces time-to-hire.
    - Ensures objective and fair screening.
    - Allows HR to focus on interviewing the best candidates.
    """)
    
    pdf.output(filename)

if __name__ == "__main__":
    create_ppt_pdf("project_presentation.pdf")
    print("PPT Generated successfully: project_presentation.pdf")
