from fpdf import FPDF
import os

class ModulePDF(FPDF):
    def header(self):
        self.set_font('Arial', 'B', 12)
        self.cell(0, 10, 'Project Modules Documentation', 0, 1, 'C')
        self.ln(5)

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.cell(0, 10, 'Page ' + str(self.page_no()), 0, 0, 'C')

    def chapter_title(self, title):
        self.set_font('Arial', 'B', 14)
        self.set_fill_color(200, 220, 255)
        self.cell(0, 10, title, 0, 1, 'L', 1)
        self.ln(4)

    def chapter_body(self, body):
        self.set_font('Courier', '', 10) # Monospace for code
        self.multi_cell(0, 5, body)
        self.ln()

    def add_file_content(self, filepath, section_name):
        self.add_page()
        self.chapter_title(section_name)
        
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            # Replace non-latin-1 characters to prevent FPDF error
            content = content.encode('latin-1', 'replace').decode('latin-1')
            self.chapter_body(content)
        except Exception as e:
            self.chapter_body(f"Error reading file: {str(e)}")

def create_modules_pdf(filename):
    pdf = ModulePDF()
    
    # List of modules to include
    modules = [
        ('Backend API', 'backend/main.py'),
        ('Backend Matcher Logic', 'backend/matcher.py'),
        ('Backend Parser Logic', 'backend/parser.py'),
        ('Frontend Main App', 'frontend/src/App.jsx'),
        ('Frontend Dashboard', 'frontend/src/components/Dashboard.jsx'),
        ('Frontend Chat Widget', 'frontend/src/components/ChatWidget.jsx'),
        ('Frontend Hero Section', 'frontend/src/components/Hero.jsx'),
    ]
    
    base_dir = os.path.dirname(os.path.abspath(__file__))
    
    for title, rel_path in modules:
        full_path = os.path.join(base_dir, rel_path)
        if os.path.exists(full_path):
            pdf.add_file_content(full_path, f"{title} ({rel_path})")
        else:
            pdf.add_page()
            pdf.chapter_title(f"{title} (Missing)")
            pdf.chapter_body(f"File not found: {full_path}")
            
    pdf.output(filename)

if __name__ == "__main__":
    create_modules_pdf("project_modules.pdf")
    print("Modules PDF Generated successfully: project_modules.pdf")
